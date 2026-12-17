(() => {
  const TRANSLATIONS = {
    kz: {
      page_title: 'FinSafe.kz — қаржылық қауіпсіздік',
      page_description: 'FinSafe.kz — алаяқтықтан қорғану және қаржылық қауіпсіздік',
      brand: 'FinSafe.kz',
      nav_label: 'Навигация',
      language_label: 'Тілді таңдау',
      nav_articles: 'Қауіптер базасы',
      nav_quiz: 'Викторина',
      nav_profile: 'Жеке кабинет',
      nav_admin: 'Әкімші панелі',
      login: 'Кіру',
      register: 'Тіркелу',
      logout: 'Шығу',
      articles_eyebrow: 'Қаржылық сауаттылық',
      articles_heading: 'Қауіптерді таныңыз. Ақшаңызды қорғаңыз.',
      articles_intro: 'Тексерілген кеңестер алаяқтықты байқап, қауіпсіз әрекет етуге көмектеседі.',
      search_label: 'Қауіптерді іздеу',
      search_placeholder: 'Қауіптерді іздеу',
      category_label: 'Санат',
      category_all: 'Барлығы',
      category_fraud: 'Алаяқтық',
      category_phishing: 'Фишинг',
      category_investments: 'Инвестициялар',
      quiz_eyebrow: 'Өзіңізді тексеріңіз',
      quiz_heading: 'Алаяқтық па, әлде шындық па?',
      quiz_intro: 'Қысқа викторинадан өтіп, алаяқтықты қаншалықты жақсы танитыныңызды біліңіз.',
      quiz_submit: 'Жауаптарды тексеру',
      profile_eyebrow: 'Сіздің нәтижеңіз',
      profile_heading: 'Жеке кабинет',
      profile_intro: 'Білім тексерулерінің нәтижелер тарихы.',
      profile_date: 'Күні',
      profile_score: 'Нәтиже',
      profile_empty: 'Викторина нәтижелерінің тарихы осы жерде көрсетіледі.',
      admin_eyebrow: 'Мазмұнды басқару',
      admin_heading: 'Әкімші панелі',
      admin_intro: 'Қауіптер базасына материалдар қосып, жаңартыңыз.',
      article_title_label: 'Атауы',
      article_title_placeholder: 'Мақала атауы',
      article_category_label: 'Санат',
      article_category_placeholder: 'Мысалы, Фишинг',
      article_risk_label: 'Қауіп деңгейі',
      risk_low: 'Төмен',
      risk_medium: 'Орташа',
      risk_high: 'Жоғары',
      article_description_label: 'Сипаттама',
      article_description_placeholder: 'Алаяқтық схемасын сипаттаңыз',
      article_prevention_label: 'Қалай қорғануға болады',
      article_prevention_placeholder: 'Қауіпсіздік бойынша кеңестерді қосыңыз',
      article_save: 'Мақаланы сақтау',
      cancel: 'Болдырмау',
      article_table_title: 'Атауы',
      article_table_category: 'Санат',
      article_table_risk: 'Қауіп',
      article_table_status: 'Мәртебе',
      article_table_actions: 'Әрекеттер',
      close: 'Жабу',
      auth_eyebrow: 'FinSafe.kz',
      auth_heading: 'Қош келдіңіз',
      email_label: 'Электрондық пошта',
      email_placeholder: 'name@example.com',
      password_label: 'Құпиясөз',
      password_placeholder: 'Құпиясөзді енгізіңіз',
      name_label: 'Аты',
      name_placeholder: 'Атыңыз',
      chat_title: 'ФинКеңесші',
      chat_widget: 'ФинКеңесші',
      chat_window: 'Чат терезесі',
      chat_online: 'Желіде',
      chat_greeting: 'Сәлеметсіз бе! Мен ФинКеңесшімін. Сізді не алаңдатып тұрғанын жазыңыз.',
      chat_close: 'Чатты жабу',
      chat_input_label: 'Хабарламаңыз',
      chat_placeholder: 'Хабарлама жазыңыз...',
      chat_send: 'Жіберу',
      chat_open: 'Чатты ашу',
      edit: 'Өзгерту',
      delete: 'Жою',
      empty_articles: 'Әзірге мақалалар жоқ.',
      no_search_results: 'Сұрауыңыз бойынша мақалалар табылмады.',
      login_required: 'Бұл бөлімді пайдалану үшін жүйеге кіріңіз.',
      quiz_login_required: 'Тест жауаптарын жіберу үшін жүйеге кіріңіз.',
      login_success: 'Жүйеге сәтті кірдіңіз.',
      register_success: 'Тіркелгі сәтті құрылды.',
      logout_success: 'Жүйеден шықтыңыз.',
      article_added: 'Мақала қосылды.',
      article_updated: 'Мақала жаңартылды.',
      article_deleted: 'Мақала жойылды.',
      confirm_delete: 'Бұл мақаланы жойғыңыз келе ме?',
      quiz_result: 'Нәтиже: {score} / {total}',
      correct_answer: 'Дұрыс жауап: {answer}',
      selected_answer: 'Сіздің жауабыңыз: {answer}',
      explanation: 'Түсіндірме',
      answer_correct: 'Дұрыс',
      answer_incorrect: 'Қате',
      no_results: 'Тест нәтижелері әлі жоқ.',
      api_error: 'Сұрауды орындау мүмкін болмады. Қайталап көріңіз.',
      articles_error: 'Мақалаларды жүктеу мүмкін болмады.',
      quiz_error: 'Викторинаны жүктеу мүмкін болмады.',
      profile_error: 'Нәтижелер тарихын жүктеу мүмкін болмады.',
      login_error: 'Жүйеге кіру мүмкін болмады.',
      register_error: 'Тіркелу мүмкін болмады.',
      article_save_error: 'Мақаланы сақтау мүмкін болмады.',
      article_delete_error: 'Мақаланы жою мүмкін болмады.',
      quiz_submit_error: 'Жауаптарды жіберу мүмкін болмады.',
      chat_error: 'Хабарламаны жіберу мүмкін болмады.',
      chat_reply_error: 'Кеңесшінің жауабын алу мүмкін болмады.'
    },
    ru: {
      page_title: 'FinSafe.kz — финансовая безопасность',
      page_description: 'FinSafe.kz — финансовая безопасность и защита от мошенничества',
      brand: 'FinSafe.kz',
      nav_label: 'Навигация',
      language_label: 'Выбор языка',
      nav_articles: 'База угроз',
      nav_quiz: 'Викторина',
      nav_profile: 'Личный кабинет',
      nav_admin: 'Админ-панель',
      login: 'Войти',
      register: 'Регистрация',
      logout: 'Выйти',
      articles_eyebrow: 'Финансовая грамотность',
      articles_heading: 'Распознавайте угрозы. Защищайте свои деньги.',
      articles_intro: 'Проверенные советы помогут заметить мошенничество и безопасно действовать.',
      search_label: 'Поиск угроз',
      search_placeholder: 'Поиск по угрозам',
      category_label: 'Категория',
      category_all: 'Все',
      category_fraud: 'Мошенничество',
      category_phishing: 'Фишинг',
      category_investments: 'Инвестиции',
      quiz_eyebrow: 'Проверьте себя',
      quiz_heading: 'Развод или реальность?',
      quiz_intro: 'Пройдите короткую викторину и узнайте, насколько хорошо вы распознаёте мошенничество.',
      quiz_submit: 'Проверить ответы',
      profile_eyebrow: 'Ваш прогресс',
      profile_heading: 'Личный кабинет',
      profile_intro: 'История результатов ваших проверок знаний.',
      profile_date: 'Дата',
      profile_score: 'Результат',
      profile_empty: 'Ваша история прохождения викторины появится здесь.',
      admin_eyebrow: 'Управление контентом',
      admin_heading: 'Админ-панель',
      admin_intro: 'Добавляйте и обновляйте материалы базы угроз.',
      article_title_label: 'Название',
      article_title_placeholder: 'Название статьи',
      article_category_label: 'Категория',
      article_category_placeholder: 'Например, Фишинг',
      article_risk_label: 'Уровень риска',
      risk_low: 'Низкий',
      risk_medium: 'Средний',
      risk_high: 'Высокий',
      article_description_label: 'Описание',
      article_description_placeholder: 'Опишите схему мошенничества',
      article_prevention_label: 'Как защититься',
      article_prevention_placeholder: 'Добавьте рекомендации по безопасности',
      article_save: 'Сохранить статью',
      cancel: 'Отмена',
      article_table_title: 'Название',
      article_table_category: 'Категория',
      article_table_risk: 'Риск',
      article_table_status: 'Статус',
      article_table_actions: 'Действия',
      close: 'Закрыть',
      auth_eyebrow: 'FinSafe.kz',
      auth_heading: 'Рады вас видеть',
      email_label: 'Электронная почта',
      email_placeholder: 'name@example.com',
      password_label: 'Пароль',
      password_placeholder: 'Введите пароль',
      name_label: 'Имя',
      name_placeholder: 'Ваше имя',
      chat_title: 'ФинКонсультант',
      chat_widget: 'ФинКонсультант',
      chat_window: 'Окно чата',
      chat_online: 'Онлайн',
      chat_greeting: 'Здравствуйте! Я ФинКонсультант. Расскажите, что вас беспокоит.',
      chat_close: 'Закрыть чат',
      chat_input_label: 'Ваше сообщение',
      chat_placeholder: 'Напишите сообщение...',
      chat_send: 'Отправить',
      chat_open: 'Открыть чат',
      edit: 'Редактировать',
      delete: 'Удалить',
      empty_articles: 'Пока нет статей.',
      no_search_results: 'По вашему запросу ничего не найдено.',
      login_required: 'Войдите, чтобы воспользоваться этим разделом.',
      quiz_login_required: 'Войдите в аккаунт, чтобы отправить ответы теста.',
      login_success: 'Вы успешно вошли.',
      register_success: 'Регистрация прошла успешно.',
      logout_success: 'Вы вышли из аккаунта.',
      article_added: 'Статья добавлена.',
      article_updated: 'Статья обновлена.',
      article_deleted: 'Статья удалена.',
      confirm_delete: 'Удалить эту статью?',
      quiz_result: 'Результат: {score} / {total}',
      correct_answer: 'Правильный ответ: {answer}',
      selected_answer: 'Ваш ответ: {answer}',
      explanation: 'Пояснение',
      answer_correct: 'Верно',
      answer_incorrect: 'Неверно',
      no_results: 'Результатов тестов пока нет.',
      api_error: 'Не удалось выполнить запрос. Попробуйте ещё раз.',
      articles_error: 'Не удалось загрузить статьи.',
      quiz_error: 'Не удалось загрузить викторину.',
      profile_error: 'Не удалось загрузить историю результатов.',
      login_error: 'Не удалось войти.',
      register_error: 'Не удалось зарегистрироваться.',
      article_save_error: 'Не удалось сохранить статью.',
      article_delete_error: 'Не удалось удалить статью.',
      quiz_submit_error: 'Не удалось отправить ответы.',
      chat_error: 'Не удалось отправить сообщение.',
      chat_reply_error: 'Не удалось получить ответ консультанта.'
    },
    en: {
      page_title: 'FinSafe.kz — financial safety',
      page_description: 'FinSafe.kz — financial safety and fraud prevention',
      brand: 'FinSafe.kz',
      nav_label: 'Navigation',
      language_label: 'Choose language',
      nav_articles: 'Threat library',
      nav_quiz: 'Quiz',
      nav_profile: 'My account',
      nav_admin: 'Admin panel',
      login: 'Log in',
      register: 'Sign up',
      logout: 'Log out',
      articles_eyebrow: 'Financial literacy',
      articles_heading: 'Spot threats. Protect your money.',
      articles_intro: 'Practical guidance to help you recognize scams and stay safe.',
      search_label: 'Search threats',
      search_placeholder: 'Search threats',
      category_label: 'Category',
      category_all: 'All',
      category_fraud: 'Fraud',
      category_phishing: 'Phishing',
      category_investments: 'Investments',
      quiz_eyebrow: 'Test yourself',
      quiz_heading: 'Scam or reality?',
      quiz_intro: 'Take a short quiz to see how well you can recognize scams.',
      quiz_submit: 'Check answers',
      profile_eyebrow: 'Your progress',
      profile_heading: 'My account',
      profile_intro: 'Your quiz results history.',
      profile_date: 'Date',
      profile_score: 'Score',
      profile_empty: 'Your quiz history will appear here.',
      admin_eyebrow: 'Content management',
      admin_heading: 'Admin panel',
      admin_intro: 'Add and update content in the threat library.',
      article_title_label: 'Title',
      article_title_placeholder: 'Article title',
      article_category_label: 'Category',
      article_category_placeholder: 'For example, Phishing',
      article_risk_label: 'Risk level',
      risk_low: 'Low',
      risk_medium: 'Medium',
      risk_high: 'High',
      article_description_label: 'Description',
      article_description_placeholder: 'Describe the scam',
      article_prevention_label: 'How to stay safe',
      article_prevention_placeholder: 'Add safety recommendations',
      article_save: 'Save article',
      cancel: 'Cancel',
      article_table_title: 'Title',
      article_table_category: 'Category',
      article_table_risk: 'Risk',
      article_table_status: 'Status',
      article_table_actions: 'Actions',
      close: 'Close',
      auth_eyebrow: 'FinSafe.kz',
      auth_heading: 'Welcome back',
      email_label: 'Email address',
      email_placeholder: 'name@example.com',
      password_label: 'Password',
      password_placeholder: 'Enter your password',
      name_label: 'Name',
      name_placeholder: 'Your name',
      chat_title: 'FinConsultant',
      chat_widget: 'FinConsultant',
      chat_window: 'Chat window',
      chat_online: 'Online',
      chat_greeting: 'Hello! I am FinConsultant. Tell me what concerns you.',
      chat_close: 'Close chat',
      chat_input_label: 'Your message',
      chat_placeholder: 'Write a message...',
      chat_send: 'Send',
      chat_open: 'Open chat',
      edit: 'Edit',
      delete: 'Delete',
      empty_articles: 'There are no articles yet.',
      no_search_results: 'No articles matched your search.',
      login_required: 'Log in to use this section.',
      quiz_login_required: 'Log in to submit your quiz answers.',
      login_success: 'You are now logged in.',
      register_success: 'Your account has been created.',
      logout_success: 'You have logged out.',
      article_added: 'Article added.',
      article_updated: 'Article updated.',
      article_deleted: 'Article deleted.',
      confirm_delete: 'Delete this article?',
      quiz_result: 'Score: {score} / {total}',
      correct_answer: 'Correct answer: {answer}',
      selected_answer: 'Your answer: {answer}',
      explanation: 'Explanation',
      answer_correct: 'Correct',
      answer_incorrect: 'Incorrect',
      no_results: 'There are no quiz results yet.',
      api_error: 'The request failed. Please try again.',
      articles_error: 'Could not load articles.',
      quiz_error: 'Could not load the quiz.',
      profile_error: 'Could not load your results history.',
      login_error: 'Could not log in.',
      register_error: 'Could not create your account.',
      article_save_error: 'Could not save the article.',
      article_delete_error: 'Could not delete the article.',
      quiz_submit_error: 'Could not submit your answers.',
      chat_error: 'Could not send your message.',
      chat_reply_error: 'Could not get a reply from the consultant.'
    }
  };

  Object.assign(TRANSLATIONS.kz, {
    nav_calculators: 'Калькуляторлар',
    nav_services: 'Үнемдеу және сервистер',
    nav_plans: 'Тарифтер',
    pro_badge: 'PRO',
    trust_scams: 'алаяқтық схемасы',
    trust_calculators: 'пайдалы калькулятор',
    trust_languages: 'тіл',
    trust_label: 'FinSafe.kz қаржылық қауіпсіздік бойынша көмектеседі',
    trust_hotlines: 'ҚР жедел желілері',
    suggest_article: 'Мақала ұсыну',
    calculators_eyebrow: 'Шешім қабылдау құралдары',
    calculators_heading: 'Алдын ала есептеңіз. Сенімді шешім қабылдаңыз.',
    calculators_intro: 'Жылдам есептер тәуекелдерді, несие жүктемесін және жинақтарды бағалауға көмектеседі.',
    calc_pyramid_title: 'Қаржы пирамидасын анықтау',
    calc_pyramid_intro: 'Уәде етілген жылдық кірісті Қазақстандағы көрсеткіштермен салыстырыңыз.',
    calc_yield_label: 'Уәде етілген жылдық кіріс, %',
    calc_deposit_rate: 'Депозиттердің орташа мөлшерлемесі',
    calc_base_rate: 'ҚР Ұлттық Банкінің базалық мөлшерлемесі',
    calc_pyramid_safe: 'Кірістілік депозит мөлшерлемесіне жақын. Компанияны бәрібір тексеріңіз.',
    calc_pyramid_caution: 'Кірістілік базалық мөлшерлемеден жоғары. Лицензия мен тәуекелдерді тексеріңіз.',
    calc_pyramid_risk: 'Өте жоғары кірістілік — қаржы пирамидасының ықтимал белгісі. Ақша салмаңыз, алдымен тексеріңіз.',
    calc_loan_title: 'Несие және артық төлем',
    calc_loan_intro: 'Ай сайынғы аннуитеттік төлемнің шамамен есебі.',
    calc_loan_amount: 'Несие сомасы, ₸',
    calc_loan_rate: 'Жылдық мөлшерлеме, %',
    calc_loan_months: 'Мерзімі, ай',
    calc_loan_monthly_result: 'Ай сайынғы төлем: {amount} ₸',
    calc_loan_overpay_result: 'Артық төлем: {amount} ₸',
    calc_loan_total_result: 'Жалпы төлем: {amount} ₸',
    calc_reserve_title: 'Қаржылық қор',
    calc_reserve_intro: 'Күтпеген жағдайларға арналған қорды есептеңіз.',
    calc_monthly_expenses: 'Айлық шығындар, ₸',
    calc_reserve_result: '3 айға: {three} ₸ · 6 айға: {six} ₸',
    calc_latte_title: 'Күнделікті ұсақ шығындар',
    calc_latte_intro: 'Күнделікті шағын шығындардың қаншаға айналатынын көріңіз.',
    calc_daily_spend: 'Күнделікті сатып алулар, ₸',
    calc_latte_result: 'Айына: {month} ₸ · Жылына: {year} ₸ · Депозитте шамамен: {deposit} ₸',
    calculator_disclaimer: 'Есептер шамамен берілген және жеке қаржылық кеңес болып саналмайды.',
    services_eyebrow: 'Пайдалы сілтемелер',
    services_heading: 'Қазақстанның ресми сервистері',
    services_intro: 'Құқықтарды қорғау және қаржылық сауаттылық үшін тексерілген дереккөздерді пайдаланыңыз.',
    service_fingramota_title: 'Қаржылық сауаттылық',
    service_fingramota_desc: 'Қаржыны қауіпсіз басқаруға арналған материалдар мен кеңестер.',
    service_egov_title: 'Мемлекеттік қызметтер',
    service_egov_desc: 'Қызметтерді тексеру және кредит алудан ерікті бас тартуды басқару.',
    service_nb_title: 'ҚР Ұлттық Банкі',
    service_nb_desc: 'Мөлшерлемелер мен қаржы нарығы туралы ресми деректер.',
    service_eotinish_title: 'Мемлекеттік органдарға өтініш',
    service_eotinish_desc: 'Мемлекеттік органдарға өтініш жіберу және оның мәртебесін бақылау.',
    service_visit: 'Сайтқа өту ↗',
    saving_rules_eyebrow: 'Шығындарды бақылау',
    saving_rules_heading: 'Ай сайын артық төлемеудің 5 ережесі',
    saving_rule_1: 'Тұрақты жазылымдарды тексеріп, пайдаланбайтындарын тоқтатыңыз.',
    saving_rule_2: 'Тек айлық төлемді емес, несиенің толық құнын салыстырыңыз.',
    saving_rule_3: 'Айыппұл мен өсімпұлдан сақтану үшін төлемге еске салғыш қойыңыз.',
    saving_rule_4: 'Сатып алмас бұрын асықпай, бірнеше жердегі бағаны салыстырыңыз.',
    saving_rule_5: 'Кіріс түскеннен кейін аз соманы автоматты түрде жинаққа аударыңыз.',
    suggest_eyebrow: 'Қауымдастық тәжірибесі',
    suggest_heading: 'Мақала немесе оқиға ұсыну',
    suggest_intro: 'Модератор тексергеннен кейін материал қауіптер базасына қосылады.',
    suggest_submit: 'Модерацияға жіберу',
    suggest_success: 'Мақала тексеруге жіберілді.',
    moderation_eyebrow: 'Қауымдастық материалдары',
    moderation_heading: 'Модерацияда',
    moderation_empty: 'Модерацияда жаңа мақалалар жоқ.',
    moderation_approve: 'Мақұлдау',
    moderation_reject: 'Қабылдамау',
    moderation_delete: 'Жою',
    moderation_approved: 'Мақала мақұлданды.',
    moderation_rejected: 'Мақала қабылданбады.',
    moderation_confirm_reject: 'Бұл мақаланы қабылдамауды қалайсыз ба?',
    moderation_confirm_delete: 'Бұл мақаланы жойғыңыз келе ме?',
    author_label: 'Авторы: {name}',
    article_read_more: 'Толығырақ оқу',
    article_status_pending: 'Модерацияда',
    article_status_approved: 'Мақұлданды',
    article_status_rejected: 'Қабылданбады',
    plans_eyebrow: 'Қорғаныс деңгейін таңдаңыз',
    plans_heading: 'Әр адамға қаржылық қауіпсіздік',
    plans_intro: 'Тегін бастаңыз немесе кеңейтілген мүмкіндіктерді қосыңыз.',
    plan_free: 'Free',
    plan_free_name: 'Негізгі',
    per_month: '/ ай',
    plan_free_feature_1: 'Қауіптер базасы',
    plan_free_feature_2: 'Негізгі калькуляторлар',
    plan_free_feature_3: 'Қаржылық сауаттылық тесттері',
    plan_current: 'Барлығына қолжетімді',
    plan_hit: 'Танымал',
    plan_pro_name: 'Күнделікті сенімділік үшін',
    plan_pro_feature_1: 'ЖИ кеңесшісіне басым қолжетімділік',
    plan_pro_feature_2: 'Мақалаларды кідіріссіз жариялау',
    plan_pro_feature_3: 'Тексерулер мен төлемдер тарихы',
    plan_family_kicker: 'Отбасылық / B2B',
    plan_family_name: 'Отбасы мен командаға қорғаныс',
    plan_family_feature_1: '5 отбасы мүшесіне немесе команда мүшесіне дейін',
    plan_family_feature_2: 'Ортақ қауіпсіздік статистикасы',
    plan_family_feature_3: 'FinSafe PRO мүмкіндіктерінің барлығы',
    plan_connect: 'Қосу',
    profile_plan_label: 'Сіздің тарифіңіз',
    profile_plan_free_desc: 'Негізгі қолжетімділік белсенді',
    profile_plan_pro_until: 'PRO {date} дейін белсенді',
    armor_label: 'Қаржылық қорғаныс',
    armor_empty: 'Біліміңізді бағалау үшін викторинадан өтіңіз.',
    armor_caption: 'Орташа нәтиже: {percent}%. Қорғанысты күшейту үшін викторинаны жалғастырыңыз.',
    payments_eyebrow: 'Төлемдер',
    payments_heading: 'Жазылымдар тарихы',
    payment_date: 'Күні',
    payment_plan: 'Тариф',
    payment_amount: 'Сома',
    payment_status: 'Мәртебе',
    payments_empty: 'Әзірге төлемдер жоқ.',
    payment_status_paid: 'Төленді',
    payment_status_pending: 'Күтуде',
    calculator_invalid: 'Есептеу үшін жарамды мән енгізіңіз.',
    checkout_card_invalid: 'Төлемді жалғастыру үшін тест карта деректерін толтырыңыз.',
    checkout_eyebrow: 'Қауіпсіз демо-төлем',
    checkout_heading: 'Тарифті қосу',
    payment_method: 'Төлем тәсілі',
    kaspi_demo: 'Демо режимі',
    bank_card: 'Банк картасы',
    card_demo: 'Тест деректері',
    kaspi_qr_hint: 'Демо QR-код. Ақша алынбайды.',
    card_number: 'Карта нөмірі',
    card_number_placeholder: '0000 0000 0000 0000',
    card_expiry: 'Жарамдылық мерзімі',
    card_expiry_placeholder: 'АА/ЖЖ',
    card_cvv_placeholder: '•••',
    card_sandbox_note: 'Нақты төлем деректерін енгізбеңіз. Бұл — демонстрациялық форма.',
    pay_demo: 'Төлеу',
    checkout_demo_note: 'Демо-төлем: нақты ақша алынбайды.',
    subscribe_login: 'Тарифті қосу үшін жүйеге кіріңіз.',
    subscribe_success: 'Тариф сәтті қосылды.',
    subscribe_error: 'Тарифті қосу мүмкін болмады.',
    footer_description: 'Қазақстандағы қаржылық қауіпсіздік пен алаяқтықтан қорғану туралы тәуелсіз жоба.',
    footer_navigation: 'Навигация',
    footer_hotlines: 'ҚР жедел нөмірлері',
    police: 'Полиция',
    egov_support: 'Мемлекеттік қызметтер және eGov',
    footer_emergency_note: 'Тікелей қауіп төнсе, ресми қызметтерге хабарласыңыз.',
    footer_disclaimer: 'Ақпарат таныстыру мақсатында берілген және қаржылық кеңес болып саналмайды.',
    currency_kzt: '₸',
    profile_status_error: 'Профиль мәртебесін жүктеу мүмкін болмады.'
  });

  Object.assign(TRANSLATIONS.ru, {
    nav_calculators: 'Калькуляторы',
    nav_services: 'Экономия и сервисы',
    nav_plans: 'Тарифы',
    pro_badge: 'PRO',
    trust_scams: 'схем обмана',
    trust_calculators: 'полезных калькулятора',
    trust_languages: 'языка',
    trust_label: 'FinSafe.kz поможет разобраться с финансовой безопасностью',
    trust_hotlines: 'экстренные линии РК',
    suggest_article: 'Предложить статью',
    calculators_eyebrow: 'Инструменты для решений',
    calculators_heading: 'Считайте заранее. Решайте увереннее.',
    calculators_intro: 'Быстрые расчёты помогут оценить риски, кредитную нагрузку и накопления.',
    calc_pyramid_title: 'Детектор финансовой пирамиды',
    calc_pyramid_intro: 'Сравните обещанную годовую доходность с ориентирами в Казахстане.',
    calc_yield_label: 'Обещанная доходность в год, %',
    calc_deposit_rate: 'Средняя ставка по депозитам',
    calc_base_rate: 'Базовая ставка НБ РК',
    calc_pyramid_safe: 'Доходность близка к ставке по депозитам. Всё равно проверьте компанию.',
    calc_pyramid_caution: 'Доходность выше базовой ставки. Проверьте лицензию и риски.',
    calc_pyramid_risk: 'Очень высокая доходность может быть признаком финансовой пирамиды. Не переводите деньги без проверки.',
    calc_loan_title: 'Кредит и переплата',
    calc_loan_intro: 'Примерный расчёт ежемесячного аннуитетного платежа.',
    calc_loan_amount: 'Сумма кредита, ₸',
    calc_loan_rate: 'Ставка в год, %',
    calc_loan_months: 'Срок, месяцев',
    calc_loan_monthly_result: 'Ежемесячный платёж: {amount} ₸',
    calc_loan_overpay_result: 'Переплата: {amount} ₸',
    calc_loan_total_result: 'Всего к выплате: {amount} ₸',
    calc_reserve_title: 'Финансовая подушка',
    calc_reserve_intro: 'Оцените резерв на случай непредвиденных обстоятельств.',
    calc_monthly_expenses: 'Расходы в месяц, ₸',
    calc_reserve_result: 'На 3 месяца: {three} ₸ · на 6 месяцев: {six} ₸',
    calc_latte_title: 'Эффект латте',
    calc_latte_intro: 'Посмотрите, во что вырастают небольшие ежедневные траты.',
    calc_daily_spend: 'Ежедневные покупки, ₸',
    calc_latte_result: 'В месяц: {month} ₸ · за год: {year} ₸ · на депозите примерно: {deposit} ₸',
    calculator_disclaimer: 'Расчёты приблизительные и не являются индивидуальной финансовой рекомендацией.',
    services_eyebrow: 'Полезные ссылки',
    services_heading: 'Официальные сервисы Казахстана',
    services_intro: 'Используйте проверенные источники для защиты прав и повышения финансовой грамотности.',
    service_fingramota_title: 'Финансовая грамотность',
    service_fingramota_desc: 'Материалы и советы по безопасному управлению финансами.',
    service_egov_title: 'Государственные услуги',
    service_egov_desc: 'Проверка услуг и управление добровольным отказом от кредитов.',
    service_nb_title: 'Национальный Банк РК',
    service_nb_desc: 'Официальные данные о ставках и финансовом рынке.',
    service_eotinish_title: 'Обращения в госорганы',
    service_eotinish_desc: 'Подача и отслеживание обращений в государственные органы.',
    service_visit: 'Перейти на сайт ↗',
    saving_rules_eyebrow: 'Контроль расходов',
    saving_rules_heading: '5 правил, как не переплачивать каждый месяц',
    saving_rule_1: 'Проверьте регулярные подписки и отключите те, которыми не пользуетесь.',
    saving_rule_2: 'Сравнивайте полную стоимость кредита, а не только размер ежемесячного платежа.',
    saving_rule_3: 'Настройте напоминания об оплате, чтобы избежать штрафов и пени.',
    saving_rule_4: 'Перед покупкой дайте себе время и сравните цены в нескольких местах.',
    saving_rule_5: 'Откладывайте небольшую сумму автоматически сразу после дохода.',
    suggest_eyebrow: 'Опыт сообщества',
    suggest_heading: 'Предложить статью или кейс',
    suggest_intro: 'После проверки модератором материал появится в базе угроз.',
    suggest_submit: 'Отправить на модерацию',
    suggest_success: 'Статья отправлена на модерацию.',
    moderation_eyebrow: 'Материалы сообщества',
    moderation_heading: 'На модерации',
    moderation_empty: 'Новых статей на модерации нет.',
    moderation_approve: 'Одобрить',
    moderation_reject: 'Отклонить',
    moderation_delete: 'Удалить',
    moderation_approved: 'Статья одобрена.',
    moderation_rejected: 'Статья отклонена.',
    moderation_confirm_reject: 'Отклонить эту статью?',
    moderation_confirm_delete: 'Удалить эту статью?',
    author_label: 'Автор: {name}',
    article_read_more: 'Читать подробнее',
    article_status_pending: 'На модерации',
    article_status_approved: 'Одобрена',
    article_status_rejected: 'Отклонена',
    plans_eyebrow: 'Выберите уровень защиты',
    plans_heading: 'Финансовая безопасность для каждого',
    plans_intro: 'Начните бесплатно или подключите расширенные возможности.',
    plan_free: 'Free',
    plan_free_name: 'Базовый',
    per_month: '/ мес.',
    plan_free_feature_1: 'База угроз',
    plan_free_feature_2: 'Базовые калькуляторы',
    plan_free_feature_3: 'Тесты на финансовую грамотность',
    plan_current: 'Доступен всем',
    plan_hit: 'Хит',
    plan_pro_name: 'Для уверенности каждый день',
    plan_pro_feature_1: 'Приоритетный ИИ-консультант',
    plan_pro_feature_2: 'Публикация статей без задержек',
    plan_pro_feature_3: 'История проверок и платежей',
    plan_family_kicker: 'Семейный / B2B',
    plan_family_name: 'Защита для близких и команды',
    plan_family_feature_1: 'До 5 членов семьи или команды',
    plan_family_feature_2: 'Общая статистика безопасности',
    plan_family_feature_3: 'Все возможности FinSafe PRO',
    plan_connect: 'Подключить',
    profile_plan_label: 'Ваш тариф',
    profile_plan_free_desc: 'Базовый доступ активен',
    profile_plan_pro_until: 'PRO активен до {date}',
    armor_label: 'Финансовая броня',
    armor_empty: 'Пройдите викторину, чтобы оценить свои знания.',
    armor_caption: 'Средний результат: {percent}%. Продолжайте тренироваться, чтобы укрепить защиту.',
    payments_eyebrow: 'Платежи',
    payments_heading: 'История подписок',
    payment_date: 'Дата',
    payment_plan: 'Тариф',
    payment_amount: 'Сумма',
    payment_status: 'Статус',
    payments_empty: 'Платежей пока нет.',
    payment_status_paid: 'Оплачено',
    payment_status_pending: 'В ожидании',
    calculator_invalid: 'Введите корректное значение для расчёта.',
    checkout_card_invalid: 'Заполните тестовые данные карты, чтобы продолжить.',
    checkout_eyebrow: 'Безопасная демо-оплата',
    checkout_heading: 'Подключение тарифа',
    payment_method: 'Способ оплаты',
    kaspi_demo: 'Демо-режим',
    bank_card: 'Банковская карта',
    card_demo: 'Тестовые данные',
    kaspi_qr_hint: 'Демо QR-код. Деньги не списываются.',
    card_number: 'Номер карты',
    card_number_placeholder: '0000 0000 0000 0000',
    card_expiry: 'Срок действия',
    card_expiry_placeholder: 'ММ/ГГ',
    card_cvv_placeholder: '•••',
    card_sandbox_note: 'Не вводите настоящие платёжные данные. Это демонстрационная форма.',
    pay_demo: 'Оплатить',
    checkout_demo_note: 'Демо-оплата: реальные деньги не списываются.',
    subscribe_login: 'Войдите, чтобы подключить тариф.',
    subscribe_success: 'Тариф успешно подключён.',
    subscribe_error: 'Не удалось подключить тариф.',
    footer_description: 'Независимый проект о финансовой безопасности и защите от мошенничества в Казахстане.',
    footer_navigation: 'Навигация',
    footer_hotlines: 'Экстренные номера РК',
    police: 'Полиция',
    egov_support: 'Госуслуги и eGov',
    footer_emergency_note: 'При непосредственной угрозе обращайтесь в официальные службы.',
    footer_disclaimer: 'Информация носит ознакомительный характер и не является финансовой рекомендацией.',
    currency_kzt: '₸',
    profile_status_error: 'Не удалось загрузить статус профиля.'
  });

  Object.assign(TRANSLATIONS.en, {
    nav_calculators: 'Calculators',
    nav_services: 'Savings & services',
    nav_plans: 'Plans',
    pro_badge: 'PRO',
    trust_scams: 'scam patterns',
    trust_calculators: 'useful calculators',
    trust_languages: 'languages',
    trust_label: 'FinSafe.kz helps you make safer financial decisions',
    trust_hotlines: 'Kazakhstan emergency lines',
    suggest_article: 'Suggest an article',
    calculators_eyebrow: 'Decision-making tools',
    calculators_heading: 'Calculate ahead. Decide with confidence.',
    calculators_intro: 'Quick estimates help assess risks, loan costs, and savings goals.',
    calc_pyramid_title: 'Financial pyramid detector',
    calc_pyramid_intro: 'Compare promised annual returns with Kazakhstan benchmarks.',
    calc_yield_label: 'Promised annual return, %',
    calc_deposit_rate: 'Average deposit rate',
    calc_base_rate: 'National Bank base rate',
    calc_pyramid_safe: 'The return is close to the deposit rate. Verify the company anyway.',
    calc_pyramid_caution: 'The return is above the base rate. Check licensing and risks.',
    calc_pyramid_risk: 'Very high returns may signal a financial pyramid. Do not send money before verifying.',
    calc_loan_title: 'Loan and overpayment',
    calc_loan_intro: 'Estimate your monthly annuity payment.',
    calc_loan_amount: 'Loan amount, ₸',
    calc_loan_rate: 'Annual rate, %',
    calc_loan_months: 'Term, months',
    calc_loan_monthly_result: 'Monthly payment: ₸{amount}',
    calc_loan_overpay_result: 'Interest paid: ₸{amount}',
    calc_loan_total_result: 'Total repayment: ₸{amount}',
    calc_reserve_title: 'Emergency fund',
    calc_reserve_intro: 'Estimate a reserve for unexpected expenses.',
    calc_monthly_expenses: 'Monthly expenses, ₸',
    calc_reserve_result: '3 months: ₸{three} · 6 months: ₸{six}',
    calc_latte_title: 'Small-spend effect',
    calc_latte_intro: 'See how small daily purchases add up over time.',
    calc_daily_spend: 'Daily spending, ₸',
    calc_latte_result: 'Monthly: ₸{month} · yearly: ₸{year} · estimated deposit value: ₸{deposit}',
    calculator_disclaimer: 'Estimates are illustrative and are not personalized financial advice.',
    services_eyebrow: 'Useful links',
    services_heading: 'Official Kazakhstan services',
    services_intro: 'Use trusted sources for consumer protection and financial literacy.',
    service_fingramota_title: 'Financial literacy',
    service_fingramota_desc: 'Guides and advice for managing money safely.',
    service_egov_title: 'Government services',
    service_egov_desc: 'Access services and manage the voluntary credit opt-out.',
    service_nb_title: 'National Bank of Kazakhstan',
    service_nb_desc: 'Official information on rates and financial markets.',
    service_eotinish_title: 'Government enquiries',
    service_eotinish_desc: 'Submit and track requests to government agencies.',
    service_visit: 'Visit website ↗',
    saving_rules_eyebrow: 'Control your spending',
    saving_rules_heading: '5 ways to avoid overpaying every month',
    saving_rule_1: 'Review recurring subscriptions and cancel those you no longer use.',
    saving_rule_2: 'Compare the total cost of a loan, not just the monthly payment.',
    saving_rule_3: 'Set payment reminders to avoid late fees and penalties.',
    saving_rule_4: 'Pause before buying and compare prices across a few sellers.',
    saving_rule_5: 'Automatically set aside a small amount as soon as income arrives.',
    suggest_eyebrow: 'Community experience',
    suggest_heading: 'Suggest an article or case',
    suggest_intro: 'After moderator review, your submission can appear in the threat library.',
    suggest_submit: 'Submit for review',
    suggest_success: 'Your article was submitted for review.',
    moderation_eyebrow: 'Community submissions',
    moderation_heading: 'Pending review',
    moderation_empty: 'There are no new submissions to review.',
    moderation_approve: 'Approve',
    moderation_reject: 'Reject',
    moderation_delete: 'Delete',
    moderation_approved: 'Article approved.',
    moderation_rejected: 'Article rejected.',
    moderation_confirm_reject: 'Reject this article?',
    moderation_confirm_delete: 'Delete this article?',
    author_label: 'By {name}',
    article_read_more: 'Read more',
    article_status_pending: 'Pending review',
    article_status_approved: 'Approved',
    article_status_rejected: 'Rejected',
    plans_eyebrow: 'Choose your level of protection',
    plans_heading: 'Financial safety for everyone',
    plans_intro: 'Start for free or unlock additional features.',
    plan_free: 'Free',
    plan_free_name: 'Essentials',
    per_month: '/ month',
    plan_free_feature_1: 'Threat library',
    plan_free_feature_2: 'Basic calculators',
    plan_free_feature_3: 'Financial literacy quizzes',
    plan_current: 'Free for everyone',
    plan_hit: 'Popular',
    plan_pro_name: 'Confidence for every day',
    plan_pro_feature_1: 'Priority AI consultant',
    plan_pro_feature_2: 'Publish articles without a review delay',
    plan_pro_feature_3: 'Quiz and payment history',
    plan_family_kicker: 'Family / B2B',
    plan_family_name: 'Protection for family and teams',
    plan_family_feature_1: 'Up to 5 family or team members',
    plan_family_feature_2: 'Shared safety statistics',
    plan_family_feature_3: 'All FinSafe PRO features',
    plan_connect: 'Subscribe',
    profile_plan_label: 'Your plan',
    profile_plan_free_desc: 'Basic access is active',
    profile_plan_pro_until: 'PRO active until {date}',
    armor_label: 'Financial armor',
    armor_empty: 'Take the quiz to assess your knowledge.',
    armor_caption: 'Average score: {percent}%. Keep practicing to strengthen your protection.',
    payments_eyebrow: 'Payments',
    payments_heading: 'Payment history',
    payment_date: 'Date',
    payment_plan: 'Plan',
    payment_amount: 'Amount',
    payment_status: 'Status',
    payments_empty: 'There are no payments yet.',
    payment_status_paid: 'Paid',
    payment_status_pending: 'Pending',
    calculator_invalid: 'Enter a valid value to calculate.',
    checkout_card_invalid: 'Complete the demo card fields to continue.',
    checkout_eyebrow: 'Secure demo checkout',
    checkout_heading: 'Activate your plan',
    payment_method: 'Payment method',
    kaspi_demo: 'Demo mode',
    bank_card: 'Bank card',
    card_demo: 'Test details',
    kaspi_qr_hint: 'Demo QR code. No charge will be made.',
    card_number: 'Card number',
    card_number_placeholder: '0000 0000 0000 0000',
    card_expiry: 'Expiry date',
    card_expiry_placeholder: 'MM/YY',
    card_cvv_placeholder: '•••',
    card_sandbox_note: 'Do not enter real payment details. This is a demo form.',
    pay_demo: 'Pay',
    checkout_demo_note: 'Demo checkout: no real money is charged.',
    subscribe_login: 'Log in to activate a plan.',
    subscribe_success: 'Your plan is active.',
    subscribe_error: 'Could not activate the plan.',
    footer_description: 'An independent project about financial safety and fraud prevention in Kazakhstan.',
    footer_navigation: 'Navigation',
    footer_hotlines: 'Kazakhstan emergency numbers',
    police: 'Police',
    egov_support: 'Government services and eGov',
    footer_emergency_note: 'For an immediate threat, contact official emergency services.',
    footer_disclaimer: 'For informational purposes only; not financial advice.',
    currency_kzt: '₸',
    profile_status_error: 'Could not load profile status.'
  });

  const CONTENT_I18N = {
    articles: {
      1: {
        kz: {
          title: 'Банктің «қауіпсіздік қызметінен» және 1414-тен қоңырау',
          description: 'Алаяқтар өздерін Қазақстан банктерінің, Ұлттық Банктің, полицияның немесе 1414 сервисінің қызметкері ретінде таныстырады. Ақшаңызды қорғау сылтауымен «қауіпсіз шотқа» аударуды, SMS-кодты айтуды немесе қашықтан басқару бағдарламасын орнатуды сұрайды.',
          prevention: 'SMS-кодтарды, PIN-кодты және карта деректерін ешкімге айтпаңыз. Банк пен мемлекеттік органдар ақша аударуды сұрамайды. Күдікті қоңырауды тоқтатып, банктің ресми нөміріне өзіңіз хабарласыңыз.'
        },
        en: {
          title: 'Calls from a “bank security team” or 1414',
          description: 'Scammers pose as employees of Kazakhstan banks, the National Bank, police, or the 1414 service. They claim your money is at risk and ask you to transfer it to a “safe account,” share an SMS code, or install remote-access software.',
          prevention: 'Never share SMS codes, your PIN, or card details. Banks and government agencies will not ask you to transfer money. Hang up and call your bank using its official number.'
        }
      },
      2: {
        kz: {
          title: 'OLX-тегі фишинг және жалған жеткізу',
          description: 'OLX сатып алушысы немесе сатушысы әңгімені WhatsApp не Telegram-ға ауыстырып, «OLX Жеткізу» немесе «Қазпошта» атынан жалған сілтеме жібереді. Сайт карта нөмірін, CVV-кодты, баланс пен SMS-кодты сұрайды.',
          prevention: 'Хабарландыру платформасының ресми қосымшасында сөйлесіңіз. Бөгде сілтемелерге өтпеңіз және ақша алу үшін CVV-кодты, карта мерзімін, баланс не SMS-кодты енгізбеңіз.'
        },
        en: {
          title: 'OLX phishing and fake delivery',
          description: 'An OLX buyer or seller moves the conversation to WhatsApp or Telegram and sends a fake “OLX Delivery” or postal-service link. The page asks for your card number, CVV, balance, and SMS code.',
          prevention: 'Keep conversations in the official marketplace app. Avoid third-party payment links and never enter your CVV, card expiry, balance, or SMS code to receive money.'
        }
      },
      3: {
        kz: {
          title: 'Қаржы пирамидалары және жалған инвестициялар',
          description: 'Алаяқтар Қазақстанның танымал компанияларының атын жамылып, айына 20–50% «кепілді пассив кіріс» уәде етеді. Алғашқы төлемдер кейін қосылған адамдардың ақшасынан төленіп, схема ақыры құлдырайды.',
          prevention: 'Ақша салмас бұрын компания лицензиясын ҚР Қаржы нарығын реттеу және дамыту агенттігінің ресми дереккөзінен тексеріңіз. Тәуекелсіз өте жоғары кіріс — пирамиданың басты белгісі.'
        },
        en: {
          title: 'Financial pyramids and fake investments',
          description: 'Scammers promise “guaranteed passive income” of 20–50% a month while impersonating well-known Kazakhstan companies. Early payouts come from newer members’ deposits until the scheme collapses.',
          prevention: 'Before investing, verify the company’s license with Kazakhstan’s financial regulator and check official warnings. Extremely high returns with no risk are a major red flag.'
        }
      },
      4: {
        kz: {
          title: 'Дропперлік және банк картасын сату',
          description: 'Алаяқтар картаңызды өз атыңызға ашқаныңыз немесе өзге адамдардың ақшасын қабылдап аударғаныңыз үшін «оңай табыс» ұсынады. Мұндай шоттарға ұрланған ақша түседі, ал карта иесі тергеу мен шығынды өтеуге тартылуы мүмкін.',
          prevention: 'Банк картаңызды, банкингке кіру деректерін немесе ЭЦҚ-ны ешкімге бермеңіз. Бейтаныс адамдардың ақшасын сыйақы үшін қабылдамаңыз және аудармаңыз.'
        },
        en: {
          title: 'Money-mule schemes and selling bank cards',
          description: 'Scammers offer “easy money” for opening a bank card in your name or receiving and forwarding other people’s transfers. Stolen funds can pass through these accounts, exposing the cardholder to investigations and repayment claims.',
          prevention: 'Never hand over your bank card, online-banking access, or digital signature. Do not receive or forward strangers’ money for a fee.'
        }
      },
      5: {
        kz: {
          title: 'Жалған кредиттер және басқа адамның ЖСН-іне қарыз рәсімдеу',
          description: 'Әлеуметтік желілерде «кредитті міндетті түрде шығарып береміз» деп алдын ала комиссия сұрайды. Сондай-ақ алаяқтар SMS-кодтар мен биометрияны пайдаланып, басқа адамның ЖСН-іне микрокредит рәсімдеуі мүмкін.',
          prevention: 'Кредитті мақұлдау үшін алдын ала төлем жасамаңыз және тек лицензиясы бар ұйымдарға жүгініңіз. eGov mobile арқылы кредит алудан ерікті бас тартуды қосыңыз.'
        },
        en: {
          title: 'Fake loans and loans opened using someone else’s IIN',
          description: 'Social-media ads promise guaranteed loan approval in exchange for an upfront fee. Scammers may also use stolen SMS codes and biometric checks to apply for microloans using another person’s IIN.',
          prevention: 'Never pay upfront for loan approval and use only licensed lenders. Enable the voluntary credit opt-out service in eGov mobile.'
        }
      },
      6: {
        kz: {
          title: 'WhatsApp және Telegram аккаунттарын бұзу',
          description: 'Танысыңыздан «байқауға дауыс бер» деген сілтеме не QR-код келеді. Телефон нөмірі мен растау кодын енгізген соң, алаяқтар аккаунтқа кіріп, байланыстарыңыздан ақша сұрауы мүмкін.',
          prevention: 'Telegram мен WhatsApp-та екі факторлы қорғауды қосыңыз. Растау кодтарын ешкімге айтпаңыз және чатта ақша сұраған танысыңызға телефон соғып тексеріңіз.'
        },
        en: {
          title: 'WhatsApp and Telegram account takeovers',
          description: 'A contact sends a “vote in this contest” link or QR code. After you enter your phone number and verification code, scammers can take over your account and ask your contacts for money.',
          prevention: 'Enable two-step verification in Telegram and WhatsApp. Never share login codes, and call a contact directly if they ask for money in chat.'
        }
      }
    },
    questions: {
      1: {
        kz: {
          scenario: 'Сізге белгісіз нөмірден «банк қауіпсіздік қызметкері» қоңырау шалып, атыңызға кредит рәсімделіп жатқанын айтады. Операцияны тоқтату үшін «резервтік шотқа» ақша аударып, 1414-тен келген SMS-кодты айтуды сұрайды. Не істейсіз?',
          option_a: 'Қоңырауды тоқтатып, картадағы немесе банктің ресми сайтындағы нөмірге өзіңіз хабарласу.',
          option_b: 'Алаяқтардың операциясын тоқтату үшін SMS-кодты айту.',
          option_c: 'Мәселені анықтағанша ақшаны көрсетілген шотқа аудару.',
          explanation: 'Банк пен 1414 қызметі SMS-кодты сұрамайды және ақшаны «резервтік» не «қауіпсіз» шотқа аудартпайды.'
        },
        en: {
          scenario: 'An unknown caller claims to be from your bank’s security team and says someone is taking out a loan in your name. They ask you to transfer your savings to a “reserve account” and share an SMS code from 1414. What should you do?',
          option_a: 'Hang up and call the official number on your bank card or website.',
          option_b: 'Share the SMS code so the agent can stop the fraud.',
          option_c: 'Transfer the money to the account they provided while you investigate.',
          explanation: 'Banks and 1414 never ask for SMS codes or transfers to “reserve” or “safe” accounts.'
        }
      },
      2: {
        kz: {
          scenario: 'OLX-тегі сатып алушы тауарды бірден алуға келісіп, WhatsApp арқылы «OLX Жеткізу» төлем сілтемесін жібереді. Сайт карта нөмірін, CVV-кодты және балансты сұрайды. Бұл нені білдіреді?',
          option_a: 'Ақша аудару алдында картаны тексерудің қалыпты тәртібі.',
          option_b: 'Нөлдік балансы бар виртуалды картаны қолдансаңыз қауіпсіз мәміле.',
          option_c: 'Фишинг: төлем алу үшін карта нөмірі немесе телефон нөмірі жеткілікті.',
          explanation: 'Ақша аудару үшін жіберушіге CVV-код, жарамдылық мерзімі немесе карта балансы қажет емес. Бұл деректер ақша шешу үшін қолданылады.'
        },
        en: {
          scenario: 'An OLX buyer agrees to purchase immediately and sends a WhatsApp link to “OLX Delivery.” The page asks for your card number, CVV, and balance. What does this indicate?',
          option_a: 'A normal card check before a transfer.',
          option_b: 'A safe transaction if you use a virtual card with no balance.',
          option_c: 'Phishing: a card or phone number is enough to receive a payment.',
          explanation: 'A sender never needs your CVV, expiry date, or card balance to pay you. Those details can be used to take money.'
        }
      },
      3: {
        kz: {
          scenario: 'WhatsApp-та әріптесіңіз «Картам бұғатталды, досыма 45 000 ₸ жіберші, ертең қайтарамын» деп, қоңырау шалмауды сұрайды. Не істейсіз?',
          option_a: 'Әріптесіңізді ренжітпеу үшін ақшаны бірден аудару.',
          option_b: 'Әріптесіңізге кәдімгі телефонмен қоңырау шалып, өтінішті тексеру.',
          option_c: 'Чатта досының тегін сұрап алып, содан кейін ақша жіберу.',
          explanation: 'Үшінші адамның картасына ақша аудару өтініші және телефонмен сөйлесуден бас тарту — аккаунт бұзылғанының жиі кездесетін белгісі.'
        },
        en: {
          scenario: 'A colleague messages you on WhatsApp: “My card is blocked—send ₸45,000 to my friend and I’ll pay you back tomorrow.” They ask you not to call. What should you do?',
          option_a: 'Send the money immediately so you do not let your colleague down.',
          option_b: 'Call your colleague using their regular phone number to verify the request.',
          option_c: 'Ask for the friend’s full name in chat, then transfer the money.',
          explanation: 'Requests to pay a third party and avoid a phone call are common signs that a messaging account has been compromised.'
        }
      },
      4: {
        kz: {
          scenario: 'Telegram-да өз картаңызға ақша қабылдап, көрсетілген реквизиттерге аударғаныңыз үшін 5% ұсынатын жұмыс бар. Мұның салдары қандай?',
          option_a: 'Бұл төлем операторының заңды қашықтан жұмысы.',
          option_b: 'Тек Kaspi немесе Halyk арқылы аударсаңыз, қауіп жоқ.',
          option_c: 'Сіз дропперге айналасыз: шот бұғатталып, ұрланған ақшаны қайтару және қылмыстық жауапкершілік қаупі бар.',
          explanation: 'Өз картаңызды беру немесе бөгде ақшаны транзиттеу дропперлікке жатады және Қазақстанда жауапкершілікке әкелуі мүмкін.'
        },
        en: {
          scenario: 'A Telegram job offers 5% for receiving money on your bank card and forwarding it to other accounts. What could happen?',
          option_a: 'It is a legitimate remote job as a payment operator.',
          option_b: 'There is no risk if you use Kaspi or Halyk transfers.',
          option_c: 'You become a money mule: your accounts may be frozen and you could face repayment claims or criminal liability.',
          explanation: 'Handing over your card or moving other people’s funds can make you a money mule and lead to serious consequences in Kazakhstan.'
        }
      },
      5: {
        kz: {
          scenario: 'Танысыңыз «байқаудағы жиеніме дауыс бер» деген сілтеме жібереді. Сайт дауыс беру үшін телефон нөмірі мен Telegram/WhatsApp растау кодын енгізуді сұрайды. Бұл не?',
          option_a: 'Байқаудағы боттарды анықтаудың стандартты жолы.',
          option_b: 'eGov арқылы жеке тұлғаны тексеру.',
          option_c: 'Растау кодын пайдаланып, мессенджер аккаунтыңызды ұрлау әрекеті.',
          explanation: 'Бөгде сайтта растау кодын енгізу немесе QR-кодты сканерлеу алаяқтарға аккаунтыңызға толық қол жеткізуі мүмкін.'
        },
        en: {
          scenario: 'A friend sends a “vote for my niece in this contest” link. The page asks for your phone number and a Telegram/WhatsApp verification code to cast a vote. What is happening?',
          option_a: 'The contest is using a standard anti-bot check.',
          option_b: 'Your identity is being verified through eGov.',
          option_c: 'Someone is trying to take over your messaging account using the login code.',
          explanation: 'Entering a verification code on a third-party site or scanning its QR code can give scammers full access to your account.'
        }
      }
    }
  };

  const CATEGORY_TRANSLATIONS = {
    'телефонное мошенничество': 'category_fraud',
    'фишинг': 'category_phishing',
    'инвестиционное мошенничество': 'category_investments',
    'соучастие в мошенничестве': 'category_fraud',
    'кредитное мошенничество': 'category_fraud',
    'угон аккаунтов': 'category_fraud'
  };
  const RISK_TRANSLATIONS = {
    'низкий': 'risk_low',
    'low': 'risk_low',
    'средний': 'risk_medium',
    'medium': 'risk_medium',
    'высокий': 'risk_high',
    'high': 'risk_high'
  };

  function localizedContent(collection, item) {
    const translation = CONTENT_I18N[collection]
      && CONTENT_I18N[collection][item.id]
      && CONTENT_I18N[collection][item.id][lang];
    return translation ? { ...item, ...translation } : item;
  }

  function formatMoney(value) {
    const locale = lang === 'kz' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.round(value || 0));
  }

  let lang = localStorage.getItem('lang');
  if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang)) {
    lang = 'ru';
  }

  let token = localStorage.getItem('token') || '';
  let user = readStoredUser();
  let articles = [];
  let questions = [];
  let quizDetails = null;
  let profileResults = [];
  let profilePayments = [];
  let searchTimer;
  let toastTimer;

  function readStoredUser() {
    try {
      const stored = JSON.parse(localStorage.getItem('user') || 'null');
      return stored && typeof stored === 'object' ? stored : null;
    } catch (error) {
      localStorage.removeItem('user');
      return null;
    }
  }

  function t(key, values) {
    const text = TRANSLATIONS[lang][key] || TRANSLATIONS.ru[key] || key;
    return text.replace(/\{(\w+)\}/g, (match, name) => (
      values && values[name] !== undefined ? String(values[name]) : match
    ));
  }

  function translatePage() {
    document.documentElement.lang = lang;
    document.title = t('page_title');
    $('meta[name="description"]').attr('content', t('page_description'));

    $('[data-i18n]').each(function () {
      const key = $(this).attr('data-i18n');
      $(this).text(t(key));
    });
    $('[data-i18n-placeholder]').each(function () {
      $(this).attr('placeholder', t($(this).attr('data-i18n-placeholder')));
    });
    $('[data-i18n-aria-label]').each(function () {
      $(this).attr('aria-label', t($(this).attr('data-i18n-aria-label')));
    });
    $('[data-i18n-title]').each(function () {
      $(this).attr('title', t($(this).attr('data-i18n-title')));
    });
    $('.language-option').each(function () {
      const selected = $(this).attr('data-lang') === lang;
      $(this).toggleClass('is-selected', selected).attr('aria-pressed', selected);
    });

    renderArticles();
    renderQuestions();
    renderProfileResults();
    renderProfilePayments();
    updateProfilePlan();
    renderAdminArticles();
    renderPendingArticles();
    renderChatGreeting();
    calculateAll();
    updateAuthUI();
  }

  function showToast(message) {
    const $toast = $('#toast');
    window.clearTimeout(toastTimer);
    $toast.text(message).prop('hidden', false);
    toastTimer = window.setTimeout(() => $toast.prop('hidden', true), 4200);
  }

  function api(options) {
    const requestOptions = $.extend(true, {}, options);
    const originalBeforeSend = requestOptions.beforeSend;

    requestOptions.beforeSend = function (xhr, settings) {
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }
      if (typeof originalBeforeSend === 'function') {
        return originalBeforeSend.call(this, xhr, settings);
      }
      return undefined;
    };

    return $.ajax(requestOptions).fail((xhr) => {
      const serverMessage = xhr.responseJSON && xhr.responseJSON.error;
      const message = lang === 'ru' && serverMessage ? serverMessage : t('api_error');
      showToast(message);
    });
  }

  function setAuthenticated(nextToken, nextUser) {
    token = nextToken;
    user = nextUser;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    updateAuthUI();
    updateProfilePlan();
  }

  function updateAuthUI() {
    const isAuthenticated = Boolean(token && user);
    $('.auth-actions').prop('hidden', isAuthenticated);
    $('.user-actions').prop('hidden', !isAuthenticated);
    $('.user-name').text(user ? user.name : '');
    $('.nav-link[data-view="profile"]').prop('hidden', !isAuthenticated);
    $('.nav-link[data-view="admin"]').prop('hidden', !isAuthenticated || user.role !== 'admin');
    const proUntil = user && user.pro_until ? new Date(user.pro_until) : null;
    const isPro = Boolean(user && user.is_pro && (!proUntil || proUntil.getTime() > Date.now()));
    $('#pro-badge').prop('hidden', !isPro).text(t('pro_badge'));
    if (isPro && proUntil) {
      $('#pro-badge').attr('title', t('profile_plan_pro_until', {
        date: new Intl.DateTimeFormat(lang === 'kz' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU', {
          dateStyle: 'medium'
        }).format(proUntil)
      }));
    } else {
      $('#pro-badge').removeAttr('title');
    }

    if (!isAuthenticated && $('#view-profile').hasClass('is-visible')) {
      showView('articles');
    }
    if ((!isAuthenticated || user.role !== 'admin') && $('#view-admin').hasClass('is-visible')) {
      showView('articles');
    }
  }

  function updateUserFromProfile(profile) {
    user = { ...user, ...profile };
    localStorage.setItem('user', JSON.stringify(user));
    updateAuthUI();
    updateProfilePlan();
  }

  function showView(name) {
    $('.view').removeClass('is-visible').prop('hidden', true);
    $(`#view-${name}`).addClass('is-visible').prop('hidden', false);
    $('.nav-link[data-view]').removeClass('is-active');
    $(`.nav-link[data-view="${name}"]`).addClass('is-active');

    if (name === 'articles') {
      loadArticles();
    } else if (name === 'profile') {
      loadProfileStatus();
      loadProfileResults();
      loadProfilePayments();
    } else if (name === 'admin') {
      loadArticles();
    } else if (name === 'calculators') {
      calculateAll();
    } else if (name === 'plans') {
      updateProfilePlan();
    }
    if (name === 'quiz') {
      loadQuestions();
    }
  }

  function openAuthModal(tab) {
    $('#auth-modal').prop('hidden', false);
    setAuthTab(tab || 'login');
    const $input = tab === 'register'
      ? $('#register-form input[name="name"]')
      : $('#login-form input[name="email"]');
    $input.trigger('focus');
  }

  function closeAuthModal() {
    $('#auth-modal').prop('hidden', true);
  }

  function setAuthTab(tab) {
    const isRegister = tab === 'register';
    $('.auth-tab').each(function () {
      const selected = $(this).attr('data-auth-tab') === tab;
      $(this).toggleClass('is-active', selected).attr('aria-selected', selected);
    });
    $('#login-form').prop('hidden', isRegister);
    $('#register-form').prop('hidden', !isRegister);
    $('#auth-heading').text(t(isRegister ? 'register' : 'auth_heading'));
  }

  function translateCategory(category) {
    const key = CATEGORY_TRANSLATIONS[String(category || '').trim().toLowerCase()];
    return key ? t(key) : String(category || '');
  }

  function translateRisk(risk) {
    const key = RISK_TRANSLATIONS[String(risk || '').trim().toLowerCase()];
    return key ? t(key) : String(risk || '');
  }

  function riskClass(risk) {
    const normalized = String(risk || '').trim().toLowerCase();
    if (normalized === 'высокий' || normalized === 'high') return 'risk-high';
    if (normalized === 'средний' || normalized === 'medium') return 'risk-medium';
    return 'risk-low';
  }

  function updateProfilePlan() {
    const proUntil = user && user.pro_until ? new Date(user.pro_until) : null;
    const isPro = Boolean(user && user.is_pro && (!proUntil || proUntil.getTime() > Date.now()));
    $('#profile-plan').text(isPro ? 'FinSafe PRO' : t('plan_free'));
    $('#profile-plan').toggleClass('is-pro-plan', isPro);
    if (isPro && proUntil) {
      const locale = lang === 'kz' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
      $('#profile-plan-until').text(t('profile_plan_pro_until', {
        date: new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(proUntil)
      }));
    } else {
      $('#profile-plan-until').text(t('profile_plan_free_desc'));
    }
  }

  function loadArticles() {
    return api({
      url: '/api/articles',
      method: 'GET',
      data: {
        search: $('#article-search').val() || '',
        category: $('#article-category').val() || ''
      }
    }).done((result) => {
      articles = Array.isArray(result) ? result : [];
      renderArticles();
      renderAdminArticles();
      renderPendingArticles();
    });
  }

  function renderArticles() {
    const $list = $('#articles-list');
    if (!$list.length) return;
    $list.empty();

    if (!articles.length) {
      const hasFilter = Boolean($('#article-search').val() || $('#article-category').val());
      $('<p>')
        .addClass('empty-state')
        .attr('data-i18n', hasFilter ? 'no_search_results' : 'empty_articles')
        .text(t(hasFilter ? 'no_search_results' : 'empty_articles'))
        .appendTo($list);
      return;
    }

    articles.forEach((article) => {
      const localizedArticle = localizedContent('articles', article);
      const $card = $('<article>').addClass('article-card');
      const $meta = $('<div>').addClass('article-meta');
      $('<span>').addClass('category-tag').text(translateCategory(article.category)).appendTo($meta);
      $('<span>')
        .addClass(`risk-badge ${riskClass(article.risk_level)}`)
        .text(translateRisk(article.risk_level))
        .appendTo($meta);
      if (user && user.role === 'admin' && article.status === 'pending') {
        $('<span>').addClass('status-badge status-pending').text(t('article_status_pending')).appendTo($meta);
      }
      $card.append($meta);
      $('<h2>').text(localizedArticle.title).appendTo($card);
      $('<p>').text(localizedArticle.description).appendTo($card);
      $('<span>')
        .addClass('article-author')
        .text(t('author_label', { name: article.author_name || 'FinSafe Editorial' }))
        .appendTo($card);

      const $prevention = $('<p>').addClass('article-prevention');
      $('<strong>').text(`${t('article_prevention_label')}: `).appendTo($prevention);
      $prevention.append(document.createTextNode(localizedArticle.prevention || ''));
      $card.append($prevention);
      $('<button>', {
        type: 'button',
        class: 'article-read-more',
        'data-article-open': article.id
      }).text(t('article_read_more')).appendTo($card);
      $list.append($card);
    });
  }

  function loadQuestions() {
    return api({
      url: '/api/quiz',
      method: 'GET'
    }).done((result) => {
      questions = Array.isArray(result) ? result : [];
      quizDetails = null;
      renderQuestions();
      $('#quiz-result').prop('hidden', true).empty();
    });
  }

  function renderQuestions() {
    const $container = $('#quiz-container');
    if (!$container.length) return;
    $container.empty();

    questions.forEach((question) => {
      question = localizedContent('questions', question);
      const detail = quizDetails && quizDetails.find((item) => Number(item.questionId) === Number(question.id));
      const $card = $('<section>')
        .addClass('quiz-question')
        .attr('data-question-id', question.id);
      if (detail) {
        $card.addClass(detail.isCorrect ? 'is-correct' : 'is-incorrect');
      }

      $('<h2>').text(question.scenario).appendTo($card);
      const $options = $('<div>').addClass('quiz-options');
      [
        ['A', question.option_a],
        ['B', question.option_b],
        ['C', question.option_c]
      ].forEach(([letter, text]) => {
        const $label = $('<label>').addClass('quiz-option');
        const $radio = $('<input>', {
          type: 'radio',
          name: `answer-${question.id}`,
          value: letter
        });
        if (detail && detail.selectedOption === letter) {
          $radio.prop('checked', true);
        }
        $label.append($radio, $('<span>').text(text));
        $options.append($label);
      });
      $card.append($options);

      if (detail) {
        const correctText = question[`option_${String(detail.correctOption).toLowerCase()}`] || detail.correctOption;
        const $feedback = $('<div>').addClass('quiz-feedback');
        $('<strong>')
          .text(t(detail.isCorrect ? 'answer_correct' : 'answer_incorrect'))
          .appendTo($feedback);
        if (!detail.isCorrect) {
          $('<p>').text(t('correct_answer', { answer: correctText })).appendTo($feedback);
        }
        $('<p>').text(`${t('explanation')}: ${question.explanation}`).appendTo($feedback);
        $card.append($feedback);
      }

      $container.append($card);
    });
  }

  function loadProfileResults() {
    if (!token || !user) return;
    return api({
      url: '/api/profile/results',
      method: 'GET'
    }).done((result) => {
      profileResults = Array.isArray(result) ? result : [];
      renderProfileResults();
    });
  }

  function loadProfileStatus() {
    if (!token || !user) return;
    return api({
      url: '/api/profile',
      method: 'GET'
    }).done((profile) => {
    updateUserFromProfile(profile);
    });
  }

  function loadProfilePayments() {
    if (!token || !user) return;
    return api({
      url: '/api/profile/payments',
      method: 'GET'
    }).done((result) => {
      profilePayments = Array.isArray(result.payments) ? result.payments : [];
      if (result.subscription) {
        updateUserFromProfile(result.subscription);
      }
      renderProfilePayments();
    });
  }

  function renderProfileResults() {
    const $tbody = $('#profile-results');
    if (!$tbody.length) return;
    $tbody.empty();
    $('.table-card:has(#profile-results) .empty-state')
      .prop('hidden', profileResults.length > 0)
      .text(t('profile_empty'));

    profileResults.forEach((result) => {
      const $row = $('<tr>');
      const date = result.created_at
        ? new Intl.DateTimeFormat(lang === 'kz' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }).format(new Date(result.created_at))
        : '';
      $('<td>').text(date).appendTo($row);
      $('<td>').text(`${result.score} / ${result.total}`).appendTo($row);
      $tbody.append($row);
    });

    if (!profileResults.length) {
      $('.table-card:has(#profile-results) .empty-state').text(t('profile_empty'));
    }
    renderArmor();
  }

  function renderArmor() {
    const completed = profileResults.filter((result) => Number(result.total) > 0);
    if (!completed.length) {
      $('#armor-score').text('0%');
      $('#armor-progress').css('width', '0%');
      $('#armor-caption').text(t('armor_empty'));
      return;
    }

    const average = Math.round(completed.reduce(
      (sum, result) => sum + Number(result.score) / Number(result.total),
      0
    ) / completed.length * 100);
    $('#armor-score').text(`${average}%`);
    $('#armor-progress').css('width', `${average}%`);
    $('#armor-caption').text(t('armor_caption', { percent: average }));
  }

  function renderProfilePayments() {
    const $tbody = $('#profile-payments');
    if (!$tbody.length) return;
    $tbody.empty();
    $('#payments-empty').prop('hidden', profilePayments.length > 0);

    profilePayments.forEach((payment) => {
      const $row = $('<tr>');
      const date = payment.created_at
        ? new Intl.DateTimeFormat(lang === 'kz' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }).format(new Date(payment.created_at))
        : '';
      $('<td>').text(date).appendTo($row);
      $('<td>').text(payment.plan === 'family' ? t('plan_family_kicker') : 'FinSafe PRO').appendTo($row);
      $('<td>').text(`${formatMoney(payment.amount)} ₸`).appendTo($row);
      $('<td>').append($('<span>').addClass('status-badge status-approved').text(t(
        payment.status === 'paid' ? 'payment_status_paid' : 'payment_status_pending'
      ))).appendTo($row);
      $tbody.append($row);
    });
  }

  function renderAdminArticles() {
    const $tbody = $('#admin-articles-list');
    if (!$tbody.length) return;
    $tbody.empty();

    articles.forEach((article) => {
      const localizedArticle = localizedContent('articles', article);
      const $row = $('<tr>').attr('data-article-id', article.id);
      $('<td>').append($('<strong>').text(localizedArticle.title)).appendTo($row);
      $('<td>').text(translateCategory(article.category)).appendTo($row);
      $('<td>')
        .append($('<span>').addClass(`risk-badge ${riskClass(article.risk_level)}`).text(translateRisk(article.risk_level)))
        .appendTo($row);
      const statusKey = article.status === 'pending'
        ? 'article_status_pending'
        : article.status === 'rejected'
          ? 'article_status_rejected'
          : 'article_status_approved';
      $('<td>').append($('<span>')
        .addClass(`status-badge status-${article.status || 'approved'}`)
        .text(t(statusKey))).appendTo($row);

      const $actions = $('<td>').append($('<div>').addClass('admin-row-actions'));
      $('<button>', {
        type: 'button',
        class: 'button button-quiet',
        'data-article-action': 'edit',
        'data-article-id': article.id,
        'data-i18n': 'edit'
      }).text(t('edit')).appendTo($actions.find('.admin-row-actions'));
      $('<button>', {
        type: 'button',
        class: 'button button-danger',
        'data-article-action': 'delete',
        'data-article-id': article.id,
        'data-i18n': 'delete'
      }).text(t('delete')).appendTo($actions.find('.admin-row-actions'));
      $row.append($actions);
      $tbody.append($row);
    });
  }

  function renderPendingArticles() {
    const pending = articles.filter((article) => article.status === 'pending');
    const $list = $('#pending-articles-list');
    if (!$list.length) return;
    $list.empty();
    $('#pending-count').text(pending.length);
    $('#pending-empty').prop('hidden', pending.length > 0);

    pending.forEach((article) => {
      const localizedArticle = localizedContent('articles', article);
      const $card = $('<article>').addClass('moderation-card');
      const $details = $('<div>').addClass('moderation-card-content');
      $('<div>').addClass('article-meta')
        .append($('<span>').addClass('category-tag').text(translateCategory(article.category)))
        .append($('<span>').addClass('status-badge status-pending').text(t('article_status_pending')))
        .appendTo($details);
      $('<h3>').text(localizedArticle.title).appendTo($details);
      $('<p>').text(localizedArticle.description).appendTo($details);
      $('<span>').addClass('article-author')
        .text(t('author_label', { name: article.author_name || '—' }))
        .appendTo($details);
      const $actions = $('<div>').addClass('moderation-actions');
      $('<button>', {
        type: 'button',
        class: 'button button-primary',
        'data-moderation-action': 'approve',
        'data-article-id': article.id
      }).text(t('moderation_approve')).appendTo($actions);
      $('<button>', {
        type: 'button',
        class: 'button button-quiet',
        'data-moderation-action': 'reject',
        'data-article-id': article.id
      }).text(t('moderation_reject')).appendTo($actions);
      $('<button>', {
        type: 'button',
        class: 'button button-danger',
        'data-moderation-action': 'delete',
        'data-article-id': article.id
      }).text(t('moderation_delete')).appendTo($actions);
      $card.append($details, $actions);
      $list.append($card);
    });
  }

  function calculatePyramid() {
    const annualReturn = Number($('#pyramid-yield').val());
    const $result = $('#pyramid-result');
    if (!$result.length) return;

    const status = !Number.isFinite(annualReturn) || annualReturn <= 14.5
      ? 'safe'
      : annualReturn <= 15.75
        ? 'caution'
        : 'risk';
    $result
      .removeClass('is-safe is-caution is-risk')
      .addClass(`is-${status}`)
      .text(`${annualReturn.toFixed(1)}% · ${t(`calc_pyramid_${status}`)}`);
  }

  function calculateLoan() {
    const principal = Number($('#loan-amount').val());
    const annualRate = Number($('#loan-rate').val());
    const months = Math.floor(Number($('#loan-months').val()));
    const $result = $('#loan-result');
    if (!$result.length) return;
    if (principal <= 0 || annualRate < 0 || months <= 0 || !Number.isFinite(principal + annualRate + months)) {
      $result.text(t('calculator_invalid'));
      return;
    }

    const monthlyRate = annualRate / 1200;
    const payment = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    const total = payment * months;
    $result.text([
      t('calc_loan_monthly_result', { amount: formatMoney(payment) }),
      t('calc_loan_overpay_result', { amount: formatMoney(total - principal) }),
      t('calc_loan_total_result', { amount: formatMoney(total) })
    ].join('\n'));
  }

  function calculateReserve() {
    const expenses = Number($('#reserve-expenses').val());
    const $result = $('#reserve-result');
    if (!$result.length) return;
    if (expenses < 0 || !Number.isFinite(expenses)) {
      $result.text(t('calculator_invalid'));
      return;
    }
    $result.text(t('calc_reserve_result', {
      three: formatMoney(expenses * 3),
      six: formatMoney(expenses * 6)
    }));
  }

  function calculateLatte() {
    const dailySpend = Number($('#latte-daily').val());
    const $result = $('#latte-result');
    if (!$result.length) return;
    if (dailySpend < 0 || !Number.isFinite(dailySpend)) {
      $result.text(t('calculator_invalid'));
      return;
    }
    const monthlySpend = dailySpend * 30;
    const monthlyRate = 0.145 / 12;
    const depositValue = monthlyRate === 0
      ? monthlySpend * 12
      : monthlySpend * ((Math.pow(1 + monthlyRate, 12) - 1) / monthlyRate);
    $result.text(t('calc_latte_result', {
      month: formatMoney(monthlySpend),
      year: formatMoney(monthlySpend * 12),
      deposit: formatMoney(depositValue)
    }));
  }

  function calculateAll() {
    calculatePyramid();
    calculateLoan();
    calculateReserve();
    calculateLatte();
  }

  function showArticleDetail(id) {
    const article = articles.find((item) => String(item.id) === String(id));
    if (!article) return;
    const localizedArticle = localizedContent('articles', article);
    const $meta = $('#article-detail-meta').empty();
    $('<span>').addClass('category-tag').text(translateCategory(article.category)).appendTo($meta);
    $('<span>').addClass(`risk-badge ${riskClass(article.risk_level)}`).text(translateRisk(article.risk_level)).appendTo($meta);
    $('#article-detail-author').text(t('author_label', {
      name: article.author_name || 'FinSafe Editorial'
    }));
    $('#article-detail-title').text(localizedArticle.title);
    $('#article-detail-description').text(localizedArticle.description);
    $('#article-detail-prevention').text(localizedArticle.prevention);
    $('#article-detail-modal').prop('hidden', false);
  }

  function openModal(id) {
    $(`#${id}`).prop('hidden', false);
  }

  function closeModal(id) {
    $(`#${id}`).prop('hidden', true);
  }

  function renderChatGreeting() {
    const $messages = $('#chat-messages');
    if (!$messages.length) return;
    const $greeting = $messages.children('[data-chat-greeting="true"]');
    if ($greeting.length) {
      $greeting.text(t('chat_greeting'));
      return;
    }
    if (!$messages.children().length) {
      $('<div>')
        .addClass('chat-message bot-message')
        .attr('data-chat-greeting', 'true')
        .text(t('chat_greeting'))
        .appendTo($messages);
    } else {
      $messages.children().first().attr('data-chat-greeting', 'true').text(t('chat_greeting'));
    }
  }

  function appendChatMessage(message, type) {
    const $message = $('<div>')
      .addClass(`chat-message ${type === 'user' ? 'user-message' : 'bot-message'}`)
      .text(message);
    $('#chat-messages').append($message);
    const messages = $('#chat-messages').get(0);
    if (messages) {
      messages.scrollTop = messages.scrollHeight;
    }
  }

  function setChatOpen(open) {
    $('#chat-window').prop('hidden', !open);
    $('#chat-toggle').attr('aria-expanded', open);
    if (open) {
      $('#chat-input').trigger('focus');
      const messages = $('#chat-messages').get(0);
      if (messages) messages.scrollTop = messages.scrollHeight;
    }
  }

  $(function () {
    translatePage();
    updateAuthUI();
    $('#current-year').text(new Date().getFullYear());
    loadArticles();
    loadQuestions();
    if (token && user) {
      loadProfileStatus();
    }

    $('.language-option').on('click', function () {
      const selectedLang = $(this).attr('data-lang');
      if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS, selectedLang)) return;
      lang = selectedLang;
      localStorage.setItem('lang', lang);
      translatePage();
    });

    $('.nav-link[data-view], .brand[data-view], .site-footer [data-view]').on('click', function (event) {
      event.preventDefault();
      const view = $(this).attr('data-view');
      if (view === 'profile' && (!token || !user)) {
        showToast(t('login_required'));
        openAuthModal('login');
        return;
      }
      if (view === 'admin' && (!token || !user || user.role !== 'admin')) {
        showToast(t('login_required'));
        openAuthModal('login');
        return;
      }
      showView(view);
    });

    $('#login-open').on('click', () => openAuthModal('login'));
    $('#register-open').on('click', () => openAuthModal('register'));
    $('#auth-close').on('click', closeAuthModal);
    $('[data-modal-close]').on('click', function () {
      closeModal($(this).attr('data-modal-close') + '-modal');
    });
    $('.modal-backdrop').on('click', function (event) {
      if (event.target === this) {
        $(this).prop('hidden', true);
      }
    });
    $(document).on('keydown', (event) => {
      if (event.key === 'Escape') {
        $('.modal-backdrop').prop('hidden', true);
        setChatOpen(false);
      }
    });
    $('.auth-tab').on('click', function () {
      setAuthTab($(this).attr('data-auth-tab'));
    });

    $('#login-form').on('submit', function (event) {
      event.preventDefault();
      const form = this;
      api({
        url: '/api/login',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
          email: $(form).find('[name="email"]').val(),
          password: $(form).find('[name="password"]').val()
        })
      }).done((result) => {
        setAuthenticated(result.token, result.user);
        closeAuthModal();
        form.reset();
        showToast(t('login_success'));
        if (user.role === 'admin' && $('#view-admin').hasClass('is-visible')) {
          showView('admin');
        } else if ($('#view-profile').hasClass('is-visible')) {
          loadProfileResults();
        }
      });
    });

    $('#register-form').on('submit', function (event) {
      event.preventDefault();
      const form = this;
      api({
        url: '/api/register',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
          name: $(form).find('[name="name"]').val(),
          email: $(form).find('[name="email"]').val(),
          password: $(form).find('[name="password"]').val()
        })
      }).done((result) => {
        setAuthenticated(result.token, result.user);
        closeAuthModal();
        form.reset();
        showToast(t('register_success'));
      });
    });

    $('#logout-button').on('click', () => {
      token = '';
      user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      profileResults = [];
      profilePayments = [];
      updateAuthUI();
      updateProfilePlan();
      renderProfilePayments();
      showToast(t('logout_success'));
    });

    $('#article-search').on('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(loadArticles, 250);
    });
    $('#article-category').on('change', loadArticles);
    $('.calculator-card input').on('input', calculateAll);

    $('#suggest-article-open').on('click', () => {
      if (!token || !user) {
        showToast(t('login_required'));
        openAuthModal('login');
        return;
      }
      openModal('suggest-modal');
    });

    $('#suggest-form').on('submit', function (event) {
      event.preventDefault();
      if (!token || !user) {
        showToast(t('login_required'));
        closeModal('suggest-modal');
        openAuthModal('login');
        return;
      }
      const form = this;
      const payload = Object.fromEntries(new FormData(form).entries());
      api({
        url: '/api/articles/submit',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(payload)
      }).done(() => {
        form.reset();
        closeModal('suggest-modal');
        showToast(t('suggest_success'));
        if (user.role === 'admin') loadArticles();
      });
    });

    $('#articles-list').on('click', '[data-article-open]', function () {
      showArticleDetail($(this).attr('data-article-open'));
    });

    $('[data-subscribe-plan]').on('click', function () {
      if (!token || !user) {
        showToast(t('subscribe_login'));
        openAuthModal('login');
        return;
      }
      const plan = $(this).attr('data-subscribe-plan');
      const amount = plan === 'family' ? 2990 : 1490;
      $('#checkout-plan').val(plan);
      $('#checkout-plan-label').text(t(plan === 'family' ? 'plan_family_kicker' : 'plan_pro_name'));
      $('#checkout-amount').text(`${formatMoney(amount)} ₸`);
      $('#checkout-form')[0].reset();
      $('#checkout-plan').val(plan);
      $('#card-fields').prop('hidden', true);
      $('#kaspi-panel').prop('hidden', false);
      openModal('checkout-modal');
    });

    $('input[name="payment_method"]').on('change', function () {
      const useCard = $(this).val() === 'card' && $(this).is(':checked');
      $('#card-fields').prop('hidden', !useCard);
      $('#kaspi-panel').prop('hidden', useCard);
    });

    $('#card-number').on('input', function () {
      const digits = this.value.replace(/\D/g, '').slice(0, 16);
      this.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    });
    $('#card-expiry').on('input', function () {
      const digits = this.value.replace(/\D/g, '').slice(0, 4);
      this.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });
    $('#card-cvv').on('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 4);
    });

    $('#checkout-form').on('submit', function (event) {
      event.preventDefault();
      if (!token || !user) {
        showToast(t('subscribe_login'));
        closeModal('checkout-modal');
        openAuthModal('login');
        return;
      }
      const useCard = $('input[name="payment_method"]:checked').val() === 'card';
      if (useCard) {
        const cardNumber = $('#card-number').val().replace(/\D/g, '');
        const expiry = $('#card-expiry').val().replace(/\D/g, '');
        const cvv = $('#card-cvv').val();
        if (cardNumber.length < 12 || expiry.length !== 4 || cvv.length < 3) {
          showToast(t('checkout_card_invalid'));
          return;
        }
      }
      api({
        url: '/api/subscribe',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ plan: $('#checkout-plan').val() })
      }).done((result) => {
        setAuthenticated(token, result.user);
        closeModal('checkout-modal');
        showToast(t('subscribe_success'));
        loadProfilePayments();
      });
    });

    $('#quiz-form').on('submit', function (event) {
      event.preventDefault();
      if (!token || !user) {
        showToast(t('quiz_login_required'));
        openAuthModal('login');
        return;
      }

      const answers = {};
      questions.forEach((question) => {
        const selected = $(`#quiz-container input[name="answer-${question.id}"]:checked`).val();
        if (selected) answers[question.id] = selected;
      });

      api({
        url: '/api/quiz/submit',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ answers })
      }).done((result) => {
        quizDetails = Array.isArray(result.details) ? result.details : [];
        renderQuestions();
        $('#quiz-result')
          .text(t('quiz_result', { score: result.score, total: result.total }))
          .prop('hidden', false);
        loadProfileResults();
      });
    });

    $('#article-form').on('submit', function (event) {
      event.preventDefault();
      if (!token || !user || user.role !== 'admin') {
        showToast(t('login_required'));
        openAuthModal('login');
        return;
      }

      const id = $('#article-id').val();
      const payload = {
        title: $('#article-title').val(),
        category: $('#article-category-input').val(),
        risk_level: $('#article-risk').val(),
        description: $('#article-description').val(),
        prevention: $('#article-prevention').val()
      };

      api({
        url: id ? `/api/articles/${encodeURIComponent(id)}` : '/api/articles',
        method: id ? 'PUT' : 'POST',
        contentType: 'application/json',
        data: JSON.stringify(payload)
      }).done(() => {
        this.reset();
        $('#article-id').val('');
        showToast(t(id ? 'article_updated' : 'article_added'));
        loadArticles();
      });
    });

    $('#article-cancel').on('click', () => {
      $('#article-id').val('');
    });

    $('#admin-articles-list').on('click', '[data-article-action]', function () {
      const article = articles.find((item) => String(item.id) === String($(this).attr('data-article-id')));
      if (!article) return;

      if ($(this).attr('data-article-action') === 'edit') {
        $('#article-id').val(article.id);
        $('#article-title').val(article.title);
        $('#article-category-input').val(article.category);
        $('#article-risk').val(article.risk_level);
        $('#article-description').val(article.description);
        $('#article-prevention').val(article.prevention);
        $('#article-title').trigger('focus');
        return;
      }

      if (window.confirm(t('confirm_delete'))) {
        api({
          url: `/api/articles/${encodeURIComponent(article.id)}`,
          method: 'DELETE'
        }).done(() => {
          showToast(t('article_deleted'));
          loadArticles();
        });
      }
    });

    $('#pending-articles-list').on('click', '[data-moderation-action]', function () {
      const articleId = $(this).attr('data-article-id');
      const action = $(this).attr('data-moderation-action');
      if (action === 'delete') {
        if (!window.confirm(t('moderation_confirm_delete'))) return;
        api({
          url: `/api/articles/${encodeURIComponent(articleId)}`,
          method: 'DELETE'
        }).done(() => {
          showToast(t('article_deleted'));
          loadArticles();
        });
        return;
      }

      const status = action === 'approve' ? 'approved' : 'rejected';
      if (status === 'rejected' && !window.confirm(t('moderation_confirm_reject'))) return;
      api({
        url: `/api/articles/${encodeURIComponent(articleId)}/status`,
        method: 'PATCH',
        contentType: 'application/json',
        data: JSON.stringify({ status })
      }).done(() => {
        showToast(t(status === 'approved' ? 'moderation_approved' : 'moderation_rejected'));
        loadArticles();
      });
    });

    $('#chat-toggle').on('click', () => {
      setChatOpen($('#chat-window').prop('hidden'));
    });
    $('#chat-close').on('click', () => setChatOpen(false));
    $('#chat-form').on('submit', function (event) {
      event.preventDefault();
      const $input = $('#chat-input');
      const message = String($input.val() || '').trim();
      if (!message) return;

      appendChatMessage(message, 'user');
      $input.val('');
      api({
        url: '/api/chat',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ message, lang })
      }).done((result) => {
        appendChatMessage(result.reply, 'bot');
      });
    });
  });
})();
