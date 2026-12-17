const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

async function initDB() {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await client.query(`
      ALTER TABLE users
        ADD COLUMN IF NOT EXISTS is_pro BOOLEAN DEFAULT false,
        ADD COLUMN IF NOT EXISTS pro_until TIMESTAMP;
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS articles (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        risk_level VARCHAR(50) NOT NULL,
        description TEXT NOT NULL,
        prevention TEXT NOT NULL
      );
    `);

    await client.query(`
      ALTER TABLE articles
        ADD COLUMN IF NOT EXISTS author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        ADD COLUMN IF NOT EXISTS author_name TEXT DEFAULT 'FinSafe Editorial',
        ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'approved';
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS questions (
        id SERIAL PRIMARY KEY,
        scenario TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        correct_option VARCHAR(1) NOT NULL,
        explanation TEXT NOT NULL
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        plan TEXT NOT NULL,
        amount INTEGER NOT NULL,
        status TEXT DEFAULT 'paid',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS quiz_results (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_logs (
        id SERIAL PRIMARY KEY,
        user_message TEXT NOT NULL,
        bot_reply TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const usersCount = await client.query('SELECT COUNT(*)::int AS count FROM users');
    if (usersCount.rows[0].count === 0) {
      const adminPasswordHash = await bcrypt.hash('admin123', 10);
      const userPasswordHash = await bcrypt.hash('user123', 10);

      await client.query(
        'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4), ($5, $6, $7, $8)',
        [
          'Admin FinSafe',
          'admin@finsafe.kz',
          adminPasswordHash,
          'admin',
          'User FinSafe',
          'user@finsafe.kz',
          userPasswordHash,
          'user',
        ]
      );
    }

    const articlesCount = await client.query('SELECT COUNT(*)::int AS count FROM articles');
    if (articlesCount.rows[0].count === 0) {
      const articles = [
        [
          'Звонок из «службы безопасности банка» и 1414',
          'Телефонное мошенничество',
          'Высокий',
          'Злоумышленники представляются сотрудниками банков РК, Национального банка, полиции или сервиса 1414. Под предлогом предотвращения несанкционированного списания или оформления кредита они просят перевести деньги на «безопасный счёт», продиктовать SMS-код или установить программы удалённого доступа (AnyDesk, RustDesk).',
          'Никому не сообщайте коды из SMS, ПИН-коды и данные карты. Банки и госорганы никогда не просят переводить средства на «резервные» счета. При подозрительном звонке положите трубку и сами перезвоните на официальный номер банка.'
        ],
        [
          'Фишинг на OLX и поддельная доставка',
          'Фишинг',
          'Высокий',
          'При продаже или покупке товаров на OLX мошенники переводят общение в WhatsApp или Telegram и отправляют ссылку на поддельный сайт «OLX Доставки» или «Казпочты». На странице жертву просят ввести номер карты, срок действия, CVV-код, остаток на счёте и код подтверждения из SMS.',
          'Ведите переписку только внутри официального приложения, не переходите по сторонним ссылкам для «получения оплаты» и никогда не вводите CVV-код или баланс карты для зачисления денег.'
        ],
        [
          'Финансовые пирамиды и лжеинвестиции',
          'Инвестиционное мошенничество',
          'Высокий',
          'Аферисты рекламируют «пассивный доход» с доходностью от 20–50% в месяц, прикрываясь брендами крупных казахстанских компаний (КазМунайГаз, Казатомпром, Kaspi) или криптопроектами. Выплаты первым участникам происходят за счёт взносов новых вкладчиков до момента краха схемы.',
          'Проверяйте наличие лицензии у компании на сайте АРРФР РК (gov.kz) и сверяйте проект со списком организаций с признаками финансовой пирамиды от АФМ РК. Гарантированная сверхприбыль без рисков — главный признак пирамиды.'
        ],
        [
          'Дропперство и продажа банковских карт',
          'Соучастие в мошенничестве',
          'Высокий',
          'Мошенники предлагают студентам и безработным «лёгкий заработок» за оформление банковской карты на своё имя или приём и пересылку чужих переводов за процент. На эти счета поступают похищенные у других граждан деньги, а владельцы карт становятся фигурантами уголовных и гражданских дел.',
          'Никогда не передавайте свои банковские карты, доступы к мобильному банкингу и ЭЦП третьим лицам и не соглашайтесь обналичивать или переводить средства незнакомцев за вознаграждение.'
        ],
        [
          'Поддельные кредиты и займы на чужой ИИН',
          'Кредитное мошенничество',
          'Средний',
          'В соцсетях и мессенджерах предлагают помощь в получении кредита «без отказа и с плохой историей», требуя предоплату за страховку или комиссию. Также злоумышленники используют выманенные SMS-коды от 1414 и биометрию для оформления микрозаймов на чужой ИИН.',
          'Не вносите предоплату за одобрение кредита и оформляйте займы только через официальные банки и лицензированные МФО. Активируйте услугу добровольного отказа от получения кредитов через eGov mobile.'
        ],
        [
          'Взлом аккаунтов WhatsApp и Telegram',
          'Угон аккаунтов',
          'Средний',
          'Жертве приходит сообщение от знакомого со ссылкой на «голосование в конкурсе», «список сотрудников» или предложением отсканировать QR-код. После ввода номера телефона и проверочного кода мошенники получают доступ к мессенджеру и рассылают контактам просьбы срочно занять деньги.',
          'Включите двухфакторную аутентификацию (облачный пароль) в Telegram и двухшаговую проверку в WhatsApp. Никому не передавайте коды авторизации и проверяйте просьбы о займе по обычному телефонному звонку.'
        ],
      ];

      for (const article of articles) {
        await client.query(
          'INSERT INTO articles (title, category, risk_level, description, prevention) VALUES ($1, $2, $3, $4, $5)',
          article
        );
      }
    }

    const questionsCount = await client.query('SELECT COUNT(*)::int AS count FROM questions');
    if (questionsCount.rows[0].count === 0) {
      const questions = [
        [
          'Вам звонит «сотрудник службы безопасности банка» с неизвестного номера и предупреждает, что на ваше имя пытаются оформить кредит. Для отмены просит перевести все сбережения на «специальный резервный счёт» и назвать код из SMS от 1414. Ваши действия?',
          'Положить трубку и самостоятельно перезвонить на официальный номер банка, указанный на карте.',
          'Назвать код из SMS, чтобы специалист успел заблокировать операцию мошенников.',
          'Перевести деньги на указанный резервный счёт до выяснения обстоятельств.',
          'A',
          'Настоящие сотрудники банков и сервиса 1414 никогда не запрашивают SMS-коды и не просят переводить средства на «резервные» или «безопасные» счета.'
        ],
        [
          'Покупатель на OLX без торга соглашается купить товар и отправляет в WhatsApp ссылку якобы для получения денег через «OLX Доставку». На открывшейся странице просят ввести номер карты, CVV-код и точный баланс. Что это?',
          'Обычная процедура проверки карты перед переводом средств.',
          'Безопасная сделка, если использовать виртуальную карту с нулевым балансом.',
          'Фишинговая ссылка мошенников — для получения перевода достаточно номера карты или телефона.',
          'C',
          'Чтобы перевести вам деньги, отправителю никогда не нужны CVV-код, срок действия и остаток на вашей карте. Эти данные используются для списания средств.'
        ],
        [
          'В WhatsApp приходит сообщение от коллеги: «Срочно выручай, заблокировали карту, скинь 45 000 ₸ на карту друга, завтра верну», при этом просит не звонить, так как якобы на совещании. Как поступить?',
          'Сразу перевести деньги, чтобы не подвести коллегу.',
          'Позвонить коллеге по обычной мобильной связи и лично убедиться, что его аккаунт не взломан.',
          'Уточнить в чате фамилию друга и после этого отправить перевод.',
          'B',
          'Просьба перевести деньги на карту третьего лица и отказ от звонка — классический признак взлома мессенджера.'
        ],
        [
          'В Telegram предлагают подработку: получать денежные переводы на свою банковскую карту и пересылать их дальше на указанные реквизиты, оставляя себе 5% от суммы. Чем это грозит?',
          'Это легальная удалённая работа оператором платежей.',
          'Ничем не грозит, если оформлять переводы только через Kaspi или Halyk.',
          'Вы становитесь дроппером: вам грозят блокировка счетов, обязанность вернуть похищенные деньги и уголовная ответственность.',
          'C',
          'Передача карты или транзит чужих средств — это дропперство (соучастие в отмывании похищенных денег), за которое в Казахстане предусмотрена серьёзная ответственность.'
        ],
        [
          'Знакомая присылает ссылку: «Проголосуй за племянницу в конкурсе!», а сайт просит ввести номер телефона и код подтверждения из Telegram/WhatsApp для «подтверждения голоса». Что происходит на самом деле?',
          'Это стандартная защита конкурса от накрутки ботов.',
          'Это проверка личности через систему eGov.',
          'Это попытка угона вашего аккаунта в мессенджере с помощью кода авторизации.',
          'C',
          'Ввод кода подтверждения или сканирование QR-кода на сторонних сайтах передаёт мошенникам полный доступ к вашему аккаунту, перепискам и контактам.'
        ],
      ];

      for (const question of questions) {
        await client.query(
          'INSERT INTO questions (scenario, option_a, option_b, option_c, correct_option, explanation) VALUES ($1, $2, $3, $4, $5, $6)',
          question
        );
      }
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = { pool, initDB };
