const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const { pool, initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'finsafe_secret_2026';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: 'Недействительный токен' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Токен недействителен или истёк' });
  }
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Доступ разрешён только администратору' });
  }
  return next();
}

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Заполните имя, email и пароль' });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const rawPassword = String(password);

    if (!cleanName || !cleanEmail || !rawPassword) {
      return res.status(400).json({ error: 'Заполните имя, email и пароль' });
    }

    const existingUser = await pool.query(
      'SELECT id FROM users WHERE LOWER(email) = $1',
      [cleanEmail]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'Пользователь с таким email уже существует' });
    }

    const passwordHash = await bcrypt.hash(rawPassword, 10);

    const result = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, is_pro, pro_until, created_at',
      [cleanName, cleanEmail, passwordHash, 'user']
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_pro: user.is_pro,
        pro_until: user.pro_until,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка сервера при регистрации' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Введите email и пароль' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const rawPassword = String(password);

    const result = await pool.query(
      'SELECT id, name, email, password, role, is_pro, pro_until FROM users WHERE LOWER(email) = $1',
      [cleanEmail]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(rawPassword, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_pro: user.is_pro,
        pro_until: user.pro_until,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка сервера при входе' });
  }
});

function isAdminToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }

  try {
    const user = jwt.verify(authHeader.slice(7).trim(), JWT_SECRET);
    return Boolean(user && user.role === 'admin');
  } catch (error) {
    return false;
  }
}

async function queryArticles(query, includeAll) {
  const search = query.search ? String(query.search).trim() : '';
  const category = query.category ? String(query.category).trim() : '';
  const conditions = [];
  const params = [];

  if (!includeAll) {
    params.push('approved');
    conditions.push(`status = $${params.length}`);
  }

  if (search) {
    params.push(`%${search}%`);
    const index = params.length;
    conditions.push(`(title ILIKE $${index} OR description ILIKE $${index})`);
  }

  if (category) {
    const categoryGroups = {
      'Мошенничество': [
        'Телефонное мошенничество',
        'Соучастие в мошенничестве',
        'Кредитное мошенничество',
        'Угон аккаунтов',
      ],
      'Фишинг': ['Фишинг'],
      'Инвестиции': ['Инвестиционное мошенничество'],
    };
    params.push(categoryGroups[category] || [category]);
    conditions.push(`category = ANY($${params.length}::text[])`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await pool.query(
    `SELECT id, title, category, risk_level, description, prevention, author_id, author_name, status FROM articles ${whereClause} ORDER BY id ASC`,
    params
  );
  return result.rows;
}

app.get('/api/articles', async (req, res) => {
  try {
    const result = await queryArticles(req.query, isAdminToken(req));
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при получении статей' });
  }
});

app.get('/api/admin/articles', authMiddleware, adminOnly, async (req, res) => {
  try {
    const result = await queryArticles(req.query, true);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при получении статей' });
  }
});

app.post('/api/articles/submit', authMiddleware, async (req, res) => {
  try {
    const { title, category, risk_level, description, prevention } = req.body;
    const values = [title, category, risk_level, description, prevention].map((value) => (
      typeof value === 'string' ? value.trim() : ''
    ));

    if (values.some((value) => !value)) {
      return res.status(400).json({ error: 'Все поля статьи обязательны' });
    }

    const result = await pool.query(
      `INSERT INTO articles (title, category, risk_level, description, prevention, author_id, author_name, status)
       VALUES (
         $1, $2, $3, $4, $5, $6, $7,
         CASE
           WHEN EXISTS (
             SELECT 1 FROM users
             WHERE id = $6 AND is_pro = true AND pro_until > CURRENT_TIMESTAMP
           ) THEN 'approved'
           ELSE 'pending'
         END
       )
       RETURNING id, title, category, risk_level, description, prevention, author_id, author_name, status`,
      [...values, req.user.id, req.user.name]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при отправке статьи на модерацию' });
  }
});

app.patch('/api/articles/:id/status', authMiddleware, adminOnly, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Некорректный ID статьи' });
    }
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Статус должен быть approved или rejected' });
    }

    const result = await pool.query(
      'UPDATE articles SET status = $1 WHERE id = $2 AND author_id IS NOT NULL RETURNING id, title, category, risk_level, description, prevention, author_id, author_name, status',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Пользовательская статья не найдена' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при обновлении статуса статьи' });
  }
});

app.post('/api/articles', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { title, category, risk_level, description, prevention } = req.body;

    if (!title || !category || !risk_level || !description || !prevention) {
      return res.status(400).json({ error: 'Все поля статьи обязательны' });
    }

    const result = await pool.query(
      'INSERT INTO articles (title, category, risk_level, description, prevention) VALUES ($1, $2, $3, $4, $5) RETURNING id, title, category, risk_level, description, prevention',
      [
        String(title).trim(),
        String(category).trim(),
        String(risk_level).trim(),
        String(description).trim(),
        String(prevention).trim(),
      ]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при создании статьи' });
  }
});

app.put('/api/articles/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Некорректный ID статьи' });
    }

    const { title, category, risk_level, description, prevention } = req.body;

    if (!title || !category || !risk_level || !description || !prevention) {
      return res.status(400).json({ error: 'Все поля статьи обязательны' });
    }

    const result = await pool.query(
      'UPDATE articles SET title = $1, category = $2, risk_level = $3, description = $4, prevention = $5 WHERE id = $6 RETURNING id, title, category, risk_level, description, prevention',
      [
        String(title).trim(),
        String(category).trim(),
        String(risk_level).trim(),
        String(description).trim(),
        String(prevention).trim(),
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Статья не найдена' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при обновлении статьи' });
  }
});

app.delete('/api/articles/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Некорректный ID статьи' });
    }

    const result = await pool.query(
      'DELETE FROM articles WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Статья не найдена' });
    }

    return res.json({ message: 'Статья удалена', id: result.rows[0].id });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при удалении статьи' });
  }
});

app.get('/api/quiz', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, scenario, option_a, option_b, option_c FROM questions ORDER BY id ASC'
    );
    return res.json(result.rows);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при загрузке вопросов викторины' });
  }
});

app.post('/api/quiz/submit', authMiddleware, async (req, res) => {
  try {
    const { answers } = req.body;
    if (!answers || (typeof answers !== 'object' && !Array.isArray(answers))) {
      return res.status(400).json({ error: 'Передайте ответы викторины' });
    }

    const normalizedAnswers = {};
    if (Array.isArray(answers)) {
      for (const item of answers) {
        if (!item) continue;
        const qId = item.questionId ?? item.question_id ?? item.id;
        const opt = item.answer ?? item.selectedOption ?? item.selected_option ?? item.option;
        if (qId !== undefined && opt !== undefined) {
          normalizedAnswers[String(qId)] = String(opt).trim().toUpperCase();
        }
      }
    } else {
      for (const [qId, opt] of Object.entries(answers)) {
        if (opt !== undefined && opt !== null) {
          normalizedAnswers[String(qId)] = String(opt).trim().toUpperCase();
        }
      }
    }

    const questionsResult = await pool.query(
      'SELECT id, scenario, option_a, option_b, option_c, correct_option, explanation FROM questions ORDER BY id ASC'
    );
    const questions = questionsResult.rows;

    let score = 0;
    const details = questions.map((question) => {
      const selectedOption = normalizedAnswers[String(question.id)] || null;
      const correctOption = String(question.correct_option).trim().toUpperCase();
      const isCorrect = selectedOption === correctOption;

      if (isCorrect) {
        score += 1;
      }

      return {
        questionId: question.id,
        scenario: question.scenario,
        selectedOption,
        correctOption,
        isCorrect,
        explanation: question.explanation,
      };
    });

    const total = questions.length;
    const insertResult = await pool.query(
      'INSERT INTO quiz_results (user_id, score, total) VALUES ($1, $2, $3) RETURNING id, created_at',
      [req.user.id, score, total]
    );

    return res.status(201).json({
      id: insertResult.rows[0].id,
      score,
      total,
      created_at: insertResult.rows[0].created_at,
      details,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при сохранении результата викторины' });
  }
});

app.get('/api/profile', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, is_pro, pro_until FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при получении профиля' });
  }
});

app.post('/api/subscribe', authMiddleware, async (req, res) => {
  const plans = {
    pro: 1490,
    family: 2990,
  };
  const { plan } = req.body;

  if (!Object.prototype.hasOwnProperty.call(plans, plan)) {
    return res.status(400).json({ error: 'Выберите тариф pro или family' });
  }

  const client = await pool.connect();
  let transactionStarted = false;

  try {
    await client.query('BEGIN');
    transactionStarted = true;

    const currentUser = await client.query(
      'SELECT id FROM users WHERE id = $1 FOR UPDATE',
      [req.user.id]
    );

    if (currentUser.rows.length === 0) {
      await client.query('ROLLBACK');
      transactionStarted = false;
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const payment = await client.query(
      'INSERT INTO payments (user_id, plan, amount) VALUES ($1, $2, $3) RETURNING id, user_id, plan, amount, status, created_at',
      [req.user.id, plan, plans[plan]]
    );

    const updatedUser = await client.query(
      `UPDATE users
       SET is_pro = true,
           pro_until = GREATEST(COALESCE(pro_until, CURRENT_TIMESTAMP), CURRENT_TIMESTAMP) + INTERVAL '30 days'
       WHERE id = $1
       RETURNING id, name, email, role, is_pro, pro_until`,
      [req.user.id]
    );

    await client.query('COMMIT');
    transactionStarted = false;

    return res.status(201).json({
      user: updatedUser.rows[0],
      payment: payment.rows[0],
    });
  } catch (error) {
    if (transactionStarted) {
      await client.query('ROLLBACK');
    }
    return res.status(500).json({ error: 'Ошибка при оформлении подписки' });
  } finally {
    client.release();
  }
});

app.get('/api/profile/payments', authMiddleware, async (req, res) => {
  try {
    const [userResult, paymentsResult] = await Promise.all([
      pool.query(
        'SELECT is_pro, pro_until FROM users WHERE id = $1',
        [req.user.id]
      ),
      pool.query(
        'SELECT id, plan, amount, status, created_at FROM payments WHERE user_id = $1 ORDER BY created_at DESC, id DESC',
        [req.user.id]
      ),
    ]);

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    return res.json({
      payments: paymentsResult.rows,
      subscription: userResult.rows[0],
    });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при получении истории платежей' });
  }
});

app.get('/api/profile/results', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, score, total, created_at FROM quiz_results WHERE user_id = $1 ORDER BY created_at DESC, id DESC',
      [req.user.id]
    );
    return res.json(result.rows);
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка при получении истории тестов' });
  }
});

function buildChatReply(message, lang) {
  const text = String(message).toLowerCase();

  const topics = [
    {
      keywords: ['смс', 'код', 'қоңырау', 'конырау', 'sms', 'call', '1414', 'звонок', 'банк'],
      replies: {
        kz: 'Сақ болыңыз! Банк қызметкерлері, полиция және 1414 қызметі ешқашан SMS-кодтарды, карта деректерін сұрамайды және ақшаны «қауіпсіз шотқа» аударуды талап етпейді. Қоңырауды дереу үзіп, банктің ресми нөміріне өзіңіз хабарласыңыз.',
        ru: 'Осторожно! Настоящие сотрудники банков, полиции и сервиса 1414 никогда не спрашивают SMS-коды и не просят перевести деньги на «безопасный счёт». Немедленно положите трубку и сами перезвоните на официальный номер банка.',
        en: 'Stay alert! Real bank staff, police, and 1414 never ask for SMS codes or ask you to transfer money to a "safe account." Hang up immediately and call your bank directly using its official number.',
      },
    },
    {
      keywords: ['фишинг', 'сілтеме', 'силтеме', 'olx', 'cvv', 'phishing', 'link', 'ссылка', 'доставка'],
      replies: {
        kz: 'Бұл фишинг белгісі! OLX немесе басқа хабарландыру сайттарында ақша алу үшін тек карта нөмірі жеткілікті. Күмәнді сілтемелерге өтпеңіз, CVV-кодты, карта балансын және SMS-кодтарды ешқашан енгізбеңіз.',
        ru: 'Это признак фишинга! Для получения оплаты на OLX достаточно номера карты или телефона. Не переходите по сторонним ссылкам в мессенджерах и никогда не вводите CVV-код, срок действия и баланс карты.',
        en: 'This looks like phishing! To receive a payment on OLX, a sender only needs your card or phone number. Do not open external links sent in messengers, and never enter your CVV code, expiry date, or card balance.',
      },
    },
    {
      keywords: ['пирамида', 'инвестиция', 'pyramid', 'invest', 'табыс'],
      replies: {
        kz: 'Тәуекелсіз жоғары табыс уәде ететін жобалар — қаржы пирамидасының басты белгісі. Ақша салмас бұрын компанияның лицензиясын ҚНРДА (gov.kz) сайтынан және ҚМА тізімінен тексеріңіз.',
        ru: 'Обещание гарантированной высокой доходности без риска — главный признак финансовой пирамиды. Перед вложением проверьте лицензию компании на сайте АРРФР РК (gov.kz) и список подозрительных проектов АФМ.',
        en: 'Guaranteed high returns with no risk are a classic sign of a financial pyramid. Before investing, verify the company’s license on the ARDFM (gov.kz) website and check the AFM warning list.',
      },
    },
    {
      keywords: ['дроппер', 'карта', 'dropper', 'card', 'дроп', 'аударым'],
      replies: {
        kz: 'Өз банктік картаңызды, мобильді банкингке кіру деректерін немесе ЭЦҚ-ны бөтен адамдарға бермеңіз және сыйақы үшін біреудің ақшасын аударып-шешіп бермеңіз. Дропперлік үшін қылмыстық жауапкершілік көзделген.',
        ru: 'Никому не передавайте свои банковские карты, доступ к банкингу и ЭЦП и не соглашайтесь принимать или переводить чужие деньги за процент. За дропперство в Казахстане грозит блокировка счетов и уголовная ответственность.',
        en: 'Never hand over your bank cards, banking credentials, or EDS to third parties, and do not accept or forward other people’s funds for a fee. Acting as a money mule (dropper) leads to frozen accounts and criminal liability.',
      },
    },
    {
      keywords: ['кредит', 'несие', 'loan', 'займ', 'мфо', 'иин', 'жсн'],
      replies: {
        kz: 'Несиені мақұлдау үшін алдын ала төлем сұрайтын хабарландыруларға сенбеңіз. Сондай-ақ eGov mobile қосымшасы арқылы несие алудан ерікті түрде бас тарту қызметін қосып қойыңыз.',
        ru: 'Не вносите предоплату за «гарантированное одобрение» кредита и обращайтесь только в лицензированные банки и МФО. Чтобы защитить свой ИИН, включите добровольный отказ от получения кредитов в eGov mobile.',
        en: 'Never pay an upfront fee for "guaranteed" loan approval—apply only through licensed banks and microfinance institutions. To protect your IIN, enable the voluntary credit freeze service in eGov mobile.',
      },
    },
    {
      keywords: ['взлом', 'ұрлау', 'урлау', 'hack', 'stolen', 'whatsapp', 'telegram', 'аккаунт'],
      replies: {
        kz: 'Аккаунтты қорғау үшін Telegram мен WhatsApp-та екі факторлы аутентификацияны (бұлттық құпиясөз) қосыңыз. «Дауыс беру» сілтемелерінен келген кодтарды ешкімге бермеңіз, ал ақша сұраған танысыңызға міндетті түрде қоңырау шалып тексеріңіз.',
        ru: 'Включите двухфакторную аутентификацию (облачный пароль) в Telegram и двухшаговую проверку в WhatsApp. Не вводите коды авторизации на сайтах «голосования» и всегда перезванивайте знакомым, если они просят деньги в чате.',
        en: 'Enable two-factor authentication (cloud password) in Telegram and two-step verification in WhatsApp. Never enter verification codes on "voting" sites, and always call friends by phone if they ask for money in a chat.',
      },
    },
  ];

  for (const topic of topics) {
    if (topic.keywords.some((keyword) => text.includes(keyword))) {
      return topic.replies[lang];
    }
  }

  const fallback = {
    kz: 'Сәлеметсіз бе! Мен ФинКонсультантпын. Күмәнді қоңырау, SMS-код, OLX фишингі, қаржы пирамидасы, дропперлік, несие немесе WhatsApp/Telegram бұзу туралы сұрақ қойыңыз.',
    ru: 'Здравствуйте! Я ФинКонсультант. Опишите вашу ситуацию: подозрительный звонок или SMS-код, ссылка на OLX, инвестиции/пирамида, передача карты (дропперство), кредит или взлом мессенджера.',
    en: 'Hello! I am FinConsultant. Ask me about suspicious calls or SMS codes, OLX phishing links, pyramid/investment offers, card mules (droppers), fake loans, or hacked WhatsApp/Telegram accounts.',
  };

  return fallback[lang];
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang } = req.body;

    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Введите сообщение' });
    }

    const normalizedLang = ['kz', 'ru', 'en'].includes(String(lang).toLowerCase())
      ? String(lang).toLowerCase()
      : 'ru';

    const cleanMessage = String(message).trim();
    const reply = buildChatReply(cleanMessage, normalizedLang);

    await pool.query(
      'INSERT INTO chat_logs (user_message, bot_reply) VALUES ($1, $2)',
      [cleanMessage, reply]
    );

    return res.json({ reply, lang: normalizedLang });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка в работе чат-бота' });
  }
});

async function startServer() {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`FinSafe.kz server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
