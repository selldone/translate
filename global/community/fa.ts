/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

export default {
  commons: {
    approved: "تایید شده",
    trend: "داغ",
    like: "لایک",
    share: "اشتراک گذاری",
    comment: "نظر",
    view_insight: "مشاهده آمار",
    trial_mode: "مدت استفاده رایگان",
    no_trial_mode: "بدون دوره رایگان",
    nofollow: "Nofollow",
    cross: "انشعاب",
    pin: "پین بالای صفحه",
    private: "اتاق خصوصی",
    text: "متن",
    voice: "صوت",
    video: "ویدئو",
    link: "لینک",
    image: "تصویر",

    product: "محصول",
    seo: "سئو",
    configuration: "تنظیمات",
    monetize: "کسب درآمد",
    subscription_fee: "هزینه اشتراک",
    login_msg: "برای به اشتراک گذاری نظراتتان وارد شوید.",
    topic: "موضوع",
    topic_title: "موضوع بحث",
    categories: "دسته بندی ها",
    author: "نویسنده",
    reply: "پاسخ",
    reports: "گزارش ها",
    show_more: "نمایش بیشتر..",
    disagree: "مخالف",
    agree: "موافق",
    suggestion_list: "پیشنهاد برای شما",
    following_action: "دنبال شده",
    follow_action: "دنبال کردن",
    rules_violation: "جامعه شما با شرایط نقض قوانین روبرو است!",
    cross_community: "کامیونیتی اشتراکی (کراس)",
    crossable: "قابل کراس",
    crossable_msg:
      "دیگر کامیونیتی ها قادر به باز انتشار تاپیک ها در جامعه های خود خواهند بود.",
    nofollow_msg: "افزودن تگ nofollow برای لینک ها.",
    topics: "موضوعات",
    posts: "پست ها",
    comments: "نظرات",
    total: "مجموع",
    user_reactions: "تعامل کاربران",
    impressions: "نمایش ها",
    reactions: "بازخوردها",
    saves: "ذخیره ها",
    embeds: "امبدها",
    shares: "اشتراک گذاری ها",
    you_are_admin: "شما مدیر هستید",
    you_are_moderator: "شما ناظر هستید",
    invite_friend: "دعوت از دوستان",
    nominate_friend: "تایید دوستان",
    request_nominate: "از دوستان خود بخواهید شما را تایید نمایند!",
    show_deleted_posts: "نمایش پست های حذف شده",

    moderators: "مدیران",
    bot: "ربات تلگرام",
    analytics: "تجزیه و تحلیل",
    edit: "ویرایش",
    notify: "اعلان",
    rules: "قوانین",
    explore: "جدیدترین ها",
    my_feed: "من",
    blocked_message: "شما تا این زمان بلاک شده اید",


    reported: "گزارش شده",
    report: "گزارش تخلف",

    post: "مطلب",
    attach_file:'فایل پیوست',

  },

  invite_message:
    "{user} شما را به انجمن {community} دعوت کرده است. روی لینک زیر کلیک نمایید تا نظارت دوستان خود را خوانده و نظر خود را نیز با آن ها به اشتراک بگذارید. منتظر شما هستم.",

  /** @see TopicSubscriptionType */
  subscription_type: {
    MONTHLY: "ماهانه",
    SEASONAL: "فصلی",
    YEARLY: "سالانه",
    LIFETIME: "مادام العمر",
  },

  /** @see TopicTrialType */
  trial_type: {
    TRIO: "سه روز رایگان",
    WEEK: "یک هفته رایگان",
    MONTH: "یک ماه رایگان",
  },

  /** @see PostReaction */
  post_reaction: {
    LIKE: "دوست داشتن",
    SMILE: "خوشحال",
    CLAP: "تشویق",
    IDEA: "هوشمندانه",
    DISAGREE: "مخالفت",
  },

  /** @see PostAction */
  post_action: {
    comments: "کامنت ها",
    impressions: "ایمپرشن ها",
    saves: "ذخیره ها",
    shares: "اشتراک گذاری ها",
    embeds: "امبد ها",
    reports: "گزارش ها",
  },

  /** @see CBreadcrumb **/

  nominate: {
    note: "شما می توانید فردی که میشناسید را معرفی نمایید. در صورتی که این فرد قبلا توسط فردی دیگر تایید نشده باشد, شما به عنوان تایید کننده ایشان ثبت خواهید شد. دوست شما بایستی قبلا عضو سلدان شده باشد تا بتوانید ایشان را تایید نمایید.",
    no_credit_message:
      "متاسفانه اعتبار کافی برای تایید فرد دیگری ندارید, اما به زودی این اعتبار را دریافت خواهید کرد. لطفا در روزهای بعدی بررسی نمایید.",

    title: "دوستان خود را تایید نمایید",
    remains_credit: "اعتبار شما برای معرفی دوستان",
    user_nominate: "دوست خود را انتخاب نمایید",
    action: "تایید صلاحیت",
  },

  /** @see CommunityStageLevel */
  stage_level: {
    PUBLIC: "تمام کاربران",
    PRIVATE: "مدیران",
    VERIFIED: "کاربران تایید شده",
  },

  /** @see CommunityWidget */
  widget: {
    offensive_message: "این نظر توهین آمیز است!",
    topic: "موضوع",
  },

  /** @see CommunityPostEditor */
  editor: {
    title_title: "عنوان موضوع",
    topic_desc: "شرح مبحث",
    send_post: "ارسال پست",
    no_link: "بدون پیوند",
    add_link: "افزودن پیوند",
    add_video: "افزودن ویدیو",
    add_image: "افزودن تصویر",
    no_subscription: "بدون برنامه درآمدزایی",
    nofollow_msg: "nofollow را به همه پیوندها اضافه کنید",
    cross_msg: "می تواند از این مبحث متقابل ایجاد کند",
    pin_msg: "این مبحث را به بالای عناوین دسته بندی پین کنید",
    private_on_msg: "فقط سرپرست و ناظران می توانند این مبحث را مشاهده کنند",
    private_off_msg: "هر کس می تواند این موضوع را ببیند",
    topic_placeholder: "عنوان موضوع شگفت انگیز اینجا ...",
    desc_placeholder: "توضیح مختصر در مورد موضوع ...",
    title_placeholder: "سوال یا موضوع چیست؟",
    body_placeholder: "ارسال یک پست جدید ...",
    remove_poll: "حذف نظرسنجی",
    take_screenshot: "Take as cover",
    take_link_msg: "پیوند گذشته را اینجا وارد کنید",
    eligible_title: "مراحل لازم برای ارسال",
    public:'عمومی',

  },
  tips: {
    verify_email: "ایمیل خود را ثبت و تایید نمایید.",
    verify_phone: "شماره تماس خود را تایید نمایید.",
    need_nominate: "مراحل KYC  خود را در داشوبرد > اهراز هویت > KYC کامل کنید.",
  },

  regime: {
    Aristocracy: "اریستوکراسی",
    Timocracy: "تیموکراسی",
    Oligarchy: "اولیگارشی",
    Democracy: "دموکراتیک",
    Tyranny: "استبداد",
  },

  /** @see CommunityComments */
  comment: {
    comment_plc: "ارسال نظر...",
    comment_response_plc: "ارسال پاسخ به {name}...",
    first_comment: "اولین نظر را شما ثبت نمایید...",
  },

  /** @see CommunityFilter */
  filter: {
    created_at: "جدیدترین ها",
    created_at_asc: "اولین ها",
    positive_reactions: "بیشترین پسندها",
    engaged: "بیشترین تعامل",
    all_posts: "پست ها",
    media_only: "فقط مدیا",
  },

  /** @see CommunityCategoryPage */
  /** @see CommunityTopicPage **/

  topic: {
    add_topic: "ایجاد تاپیک جدید",
    add_topic_desc:
      "ابتدا در مورد موضوع خود جستجو کنید! به هیچ وجه مباحث تکراری ایجاد نکنید ، زیرا توسط مدیران حذف می شوند.",
    can_create: "قابل ساخت توسط",
    add_cross: "افزودن تاپیک اشتراکی",
    add_cross_desc:
      "می توانید موضوعات های مشترکی با انجمن های دیگر ایجاد کنید. برای انجام این کار ، باید کد cross-community را کپی کنید.",
    admins_moderators: "مدیرها و ناظران",
    remove_msg: "درصورتی که این تاپیک را حذف نمایید قادر به بازگرداندن آن نخواهید بود!",
    remove: "حذف تاپیک",
    main_post_removed_msg: "پست اصلی این تاپیک توسط نویسنده حذف شده است!",
    delete_dialog: {
      title: "حذف تاپیک",
      message: "آیا از حذف این تاپیک مطمعن هستید؟",
      actions: "بله، پاک شود",
    },
    statistics: "آمار موضوع (تاپیک)",
  },

  community: {
    disabled: "کامیونیتی شما غیر فعال است!",
    community_url: "رفتن به صفحه کامیونیتی",
    edit: "ویرایش کامیونیتی",
    install: "نصب کامیونیتی",
    start_community_message:
      "جامعه ای فوق العاده برای کاربران و کسب و کارتان ایجاد نمایید.",
    shop_community_setting: "تنظیمات کامیونیتی",
    regime: "رژیم جامعه",
    need_verify_to_create_message:
      "برای آنکه جامعه خود را کاملا رایگان شروع کنید، مراحل زیر را بایستی طی نمایید",
    name: "نام کامیونیتی",
    name_plc: "my-community-name...",
    name_msg: "یک نام اختصاصی برای کامونیتی خود وارد نمایید",
    title: "عنوان",
    title_plc: "یک عنوان فوقالعاده برای کامیونیتی...",
    title_msg: "یک نام کوتاه و متناسب برای جامعه خود انتخاب نمایید",
    desc: "توضیح مختصر",
    desc_plc: "در این جامعه ما به دنبال...",
    desc_msg:
      "یک توضیح مختصر درباره این کامیونیتی، اهداف و چشم انداز آن بنویسید",
    enable_msg: "شما می توانید کامیونیتی خود را فعال یا غیر فعال نمایید.",
    hide_rule: "مخفی کردن قوانین",
    edit_rule: "ویرایش قوانین",
    rule_plc: "قوانین جامعه خود را بنویسید...",
    statistics: "آمار کامیونیتی",
    modern: {
      crm: "ارتباط با مشتری",
      page_subtitle: "انجمن مشتریان، تیم و تنظیمات آن.",
      all_time: "از ابتدا",
      create_action: "ایجاد کامیونیتی",
      settings_title: "تنظیمات کامیونیتی",
      dominant_regime: "شاخص غالب",
      regime_description: "بر اساس تنظیمات و فعالیت کامیونیتی محاسبه می‌شود.",
      regime_help: "این شاخص از تنظیمات و فعالیت ناظران و مشتریان محاسبه می‌شود و قابل انتخاب نیست.",
      create_title: "مشتریان خود را کنار هم جمع کنید",
      create_description: "فضایی برای پرسش‌ها، ایده‌ها و گفت‌وگو پیرامون برند خود بسازید.",
      activity: "فعالیت کامیونیتی",
      selected_period: "بازهٔ انتخاب‌شده",
      reaction_breakdown: "تفکیک واکنش‌ها",
      content_types: "نوع محتوا",
      daily_trends: "روند روزانه",
      count_per_day: "تعداد در روز",
      reports: "گزارش‌ها",
      analytics_error: "فعالیت کامیونیتی بارگذاری نشد.",
      retry: "تلاش مجدد",
      analytics_unavailable: "آمار فعالیت کامیونیتی هنوز در دسترس نیست.",
      period_help: "تعداد فعالیت‌ها مربوط به بازهٔ انتخاب‌شده است. آمار کل بالای صفحه از این بازه مستقل است.",
      identity: "هویت",
      identity_help: "نام و توضیحاتی را مشخص کنید که مشتریان در کامیونیتی می‌بینند.",
      logo_help: "لوگوی کامیونیتی را بارگذاری یا ویرایش کنید.",
      seo_help: "رفتار پیش‌فرض پیوندها را تعیین کنید. دسته‌بندی‌ها و تاپیک‌ها می‌توانند تنظیمات سئوی جداگانه داشته باشند.",
      follow_links: "دنبال کردن پیوندها",
      nofollow_links: "پیوندهای نوفالو",
      cross_help: "به کامیونیتی‌های دیگر اجازه دهید تاپیک‌های شما را بازنشر کنند.",
      topic_creation: "ایجاد تاپیک",
      topic_help: "مشخص می‌کند چه کسانی می‌توانند تاپیک بسازند. دیگر اعضا همچنان می‌توانند در تاپیک‌های موجود پست بگذارند.",
      topic_audience: "چه کسی می‌تواند تاپیک بسازد؟",
      availability: "فعال بودن کامیونیتی",
      attachments: "پیوست‌ها",
      attachments_help: "حداکثر ۳ فایل در هر پست، هر فایل حداکثر ۸ مگابایت.",
      attachment_audience: "چه کسی می‌تواند فایل پیوست کند؟",
      allowed_types: "نوع فایل‌های مجاز",
      allowed_types_help: "برای مجاز بودن همهٔ نوع‌های فایل، این بخش را خالی بگذارید.",
      allowed_types_placeholder: "یک پسوند مانند zip وارد کنید و Enter بزنید",
      rules_help: "انتظارات خود از مشارکت در کامیونیتی را روشن بیان کنید.",
      unlock_name: "باز کردن قفل نام کامیونیتی",
      lock_name: "قفل کردن نام کامیونیتی",
      topic_public: "همهٔ کاربران ثبت‌نام‌شده می‌توانند تاپیک بسازند.",
      audience_public: "همهٔ کاربران ثبت‌نام‌شده",
      audience_private: "ادمین‌ها و ناظران",
      audience_verified: "کاربران تأییدشده یا معرفی‌شده",
      topic_private: "فقط ادمین‌ها و ناظران می‌توانند تاپیک بسازند.",
      topic_verified: "ادمین‌ها، ناظران و کاربران تأییدشده یا معرفی‌شده می‌توانند تاپیک بسازند.",
      attachment_public: "همهٔ کاربران ثبت‌نام‌شده می‌توانند فایل پیوست کنند.",
      attachment_private: "فقط ادمین‌ها و ناظران می‌توانند فایل پیوست کنند.",
      attachment_verified: "ادمین‌ها، ناظران و کاربران تأییدشده یا معرفی‌شده می‌توانند فایل پیوست کنند.",
      sections_label: "بخش‌های انجمن",
      nav_community: "انجمن",
      nav_settings: "تنظیمات",
      nav_dashboard: "داشبورد",
      nav_regime: "رژیم",
      nav_team: "ادمین‌ها و ناظران",
      nav_profile: "نمایه",
      nav_participation: "مشارکت",
      nav_discovery: "دیده‌شدن",
      nav_rules: "قوانین",
      edit_profile: "ویرایش نمایه",
      fact_regime: "رژیم",
      fact_team: "تیم",
      fact_topics: "ایجاد موضوع",
      change_participation: "تغییر تنظیمات مشارکت",
      regime_Aristocracy: "با محدود بودن ایجاد موضوع، بسته بودن جاسازی، تیم بزرگ‌تر و پست‌های بیشتر از نظرها افزایش می‌یابد.",
      regime_Timocracy: "با محدود بودن ایجاد موضوع، بسته بودن جاسازی و ناظران بیشتر افزایش می‌یابد.",
      regime_Oligarchy: "با محدود بودن ایجاد موضوع، بسته بودن جاسازی، گفتگوهای پرنظر و ناظران بیشتر افزایش می‌یابد.",
      regime_Democracy: "با آزاد بودن ایجاد موضوع، جاسازی در انجمن‌های دیگر و گفتگوهای پرنظر افزایش می‌یابد.",
      regime_Tyranny: "با جریمه‌های نقض قوانین، محدود بودن ایجاد موضوع و پست‌ها و نظرهای زیاد در هر موضوع افزایش می‌یابد.",
    },
  },

  /** @see CommunityAccessController **/

  access: {
    admins: "مدیر ها",
    moderators: "ناظر ها",
    manage_admins: "تنظیم مدیر ها",
    manage_moderators: "تنظیم ناظران",
    add_moderator: "افزودن ناظر",
    modern: {
      admin_description: "مالک فروشگاه و کارکنان دارای مجوز مدیریت کامیونیتی.",
      admin_help_title: "درباره دسترسی مدیر",
      admin_help:
        "مدیران کامیونیتی، مالک فروشگاه و کارکنانی هستند که مجوز نوشتن در بخش کامیونیتی دارند. دسترسی آن‌ها به داشبورد تابع مجوزهای کارکنان است و به معنی دسترسی به همه بخش‌های فروشگاه نیست.\n\nآن‌ها تنظیمات کامیونیتی، دسته‌ها، تاپیک‌ها، محتوا و ناظران را مدیریت می‌کنند و می‌توانند تنظیمات تاپیک را ویرایش و تاپیک‌ها را حذف یا بازیابی کنند.\n\nویرایش متن پست و دیدگاه، حتی برای مدیر، فقط برای نویسنده آن ممکن است. مجوزهای کارکنان را در بخش «دسترسی» فروشگاه تنظیم کنید.",
      moderator_description: "نظارت در صفحه عمومی کامیونیتی، بدون دسترسی به داشبورد فروشگاه.",
      moderator_help_title: "درباره دسترسی ناظر",
      moderator_help:
        "ناظران در صفحه عمومی کامیونیتی فعالیت می‌کنند. آن‌ها می‌توانند حتی در دسته‌های محدود تاپیک بسازند و هنگام ایجاد، سنجاق‌شدن، نمایش عمومی یا خصوصی و قفل ارسال پست یا دیدگاه را تعیین کنند.\n\nهمچنین می‌توانند گزارش‌های تخلف را ببینند، پست یا دیدگاه نامناسب را حذف کنند و پاسخ‌ها را تأیید کنند. ویرایش متن پست و دیدگاه فقط برای نوشته‌های خودشان ممکن است. برای تغییر تنظیمات تاپیک موجود از مدیر کامیونیتی کمک بگیرید.\n\nنقش ناظر به‌تنهایی دسترسی به داشبورد فروشگاه نمی‌دهد و شامل مدیریت تنظیمات کامیونیتی، دسته‌ها، ناظران یا حذف کامل تاپیک‌ها نیست.",
      add_title: "افزودن ناظر",
      add_help: "کاربر ثبت‌نام‌شده در سل‌دان را با ایمیل او انتخاب کنید.",
      email: "ایمیل کاربر ثبت‌نام‌شده",
      list_title: "ناظران",
      remove: "حذف ناظر",
      added: "ناظر جدید اضافه شد.",
      removed: "ناظر حذف شد.",
      load_more: "نمایش بیشتر",
      manage_staff: "مدیریت دسترسی کارکنان",
      admins_count: "{count} ادمین",
      moderators_count: "{count} ناظر",
      load_error: "بارگیری ناظران ممکن نشد.",
      empty_title: "هنوز ناظری ندارید",
      empty_description: "یک کاربر ثبت‌نام‌شده در سلدان را اضافه کنید تا در نظارت بر انجمن عمومی کمک کند.",
      verified: "کاربر تأییدشده",
      manage_denied: "فقط ادمین‌های انجمن با دسترسی نوشتن انجمن می‌توانند ناظران را مدیریت کنند.",
    },
  },

  /** @see CommunityHomePage **/
  /** @see CommunityCategoryStatistic **/

  category: {
    add_new: "ایجاد دسته جدید",
    add_new_msg:
      "در کل می توانید 20 دسته ایجاد کنید. این برای دسترسی راحت تر و دسترسی بیشتر به جامعه شما کافی است.",
    title: "عنوان",
    title_plc: "یک عنوان فوق العاده...",
    title_msg: "برای دسته بندی یک نام جامع و متناسب انتخاب نمایید",
    desc: "توضیحات",
    desc_plc: "درباره این دسته...",
    desc_msg: "توضیح مختصر درباره این دسته وارد نمایید",
    restrict: "حالت محدود شده",
    restrict_msg:
      "آیا می خواهید تنها مدیران قادر به ایجاد تاپیک جدید در این دسته باشند؟",
    statistics: "آمار دسته بندی",
    remove_msg: "درصورتی که این دسته بندی را حذف نمایید قادر به بازگرداندن آن نخواهید بود!",
    delete_dialog: {
      title: "حذف دسته بندی",
      message: "آیا از حذف این دسته بندی و تمام تاپیک های داخل آن مطمعن هستید؟",
      actions: "بله، پاک شود",
    },
  },

  /** @see CBreadcrumb **/
  invite: {
    not_have_profile_error: "این کاربر پروفایل خود را تکمیل ننموده است!",
    nominated_before_error: "این کاربر قبلا معرفی و تایید شده است!",
    verified_before_error: "این پروفایل توسط سلدان تایید شده است!",
    send_invite_msg: "این پیام را برای دوستان خود ارسال نمایید",
  },

  /** @see CommunityPostActionsMenu **/
  post_actions: {
    save: "ذخیره",
    save_msg: "برای خواندن در آینده",
    copy_code: "کپی کد",
    copy_link: "کپی لینک",
    copy_link_msg: "لینک مستقیم به این پست",
    embed: "کد iframe / html این پست",
    embed_msg: "این کد را در صفحه وب خود قرار دهید",

    edit: "ویرایش پست",
    edit_msg: "محتوای متنی پست را ویرایش نمایید",

    report_msg: "آیا این محتوای پست نامناسب است؟",
    delete: "حذف پست",
    delete_msg: "این پست را حذف نمایید",
    approved: "تایید پاسخ",
    approve_action: "علامت گذاری به عنوان پاسخ تایید شده",
    approved_msg:"نشانگذاری به عنوان پاسخ تایید شده",

    delete_dialog: {
      title: "حذف پست",
      message: "آیا از حذف این پست اطمینان دارید؟",
      action: "بله، حذف شود",
    },
  },

  /** @see CommunityCommentActionsMenu **/
  comment_actions: {
    edit: "ویرایش نظر",
    link: "لینک به نظر",
    link_msg: "کپی کردن لینک به این کامنت",
    edit_msg: "ویرایش محتوای کامنت",
    delete: "حذف",
    delete_msg: "حذف این نظر",

    delete_dialog: {
      title: "حذف نظر",
      message: "آیا از حذف این نظر اطمینان دارید؟",
      action: "بله، حذف شود",
    },
  },

  embed: {
    copy_code_msg: "این کد را در صفحه html خود قرار دهید.",
    copy_code: "کپی کد",
  },
  /** Modern community pages (official Selldone community). @see CLayout `modern` */
  page: {
    breadcrumb: "مسیر کامیونیتی",
    community: "کامیونیتی",
    category: "دسته‌بندی",
    search_placeholder: "جستجوی پست‌ها یا #هشتگ‌ها",
    insights: "آمار",
    insights_hint: "نمودارها و آمار را در همین صفحه نشان می‌دهد. فقط مدیران کامیونیتی این کلید را می‌بینند.",
    admins_only: "فقط مدیران کامیونیتی این بخش را می‌بینند",
    manage: "مدیریت کامیونیتی",
    your_comments: "پاسخ‌ها",
    facts_categories: "دسته‌بندی",
    facts_topics: "موضوع",
    facts_posts: "پست",
    facts_comments: "نظر",
    pulse_title: "نبض کامیونیتی",
    pulse_subtitle: "فعالیت در همه دسته‌بندی‌ها",
    category_insights: "آمار دسته‌بندی",
    topic_insights: "آمار موضوع",
    categories_subtitle: "جایی برای پرسیدن، پاسخ دادن یا به اشتراک گذاشتن انتخاب کنید.",
    new_topics_today: "موضوع جدید امروز: {count}",
    posts_today: "پست امروز: {count}",
    last_days: "{days} روز گذشته",
    topics_restricted: "در این دسته فقط مدیران و ناظران موضوع جدید می‌سازند. برای شرکت در گفتگو، داخل یک موضوع پاسخ دهید.",
    latest_activity: "جدیدترین فعالیت در ابتدا",
    no_topics: "هنوز موضوعی وجود ندارد.",
    posting_here: "ارسال در این دسته",
    start_topics: "ساخت موضوع",
    cross_topics: "موضوع مشترک",
    allowed: "مجاز",
    not_allowed: "غیرمجاز",
    pinned: "سنجاق‌شده",
    cross_topic: "موضوع مشترک",
    started: "شروع شده {time}",
    started_label: "شروع",
    about_topic: "درباره این موضوع",
    contributors: "مشارکت‌کنندگان",
    following: "دنبال‌کنندگان",
    post_insights: "آمار پست",
    since_published: "از زمان انتشار",
    media_views: "پخش رسانه",
    explore_subtitle: "تازه‌ترین پست‌های همه موضوع‌ها، جدیدترین در ابتدا.",
    no_posts: "هنوز پستی وجود ندارد.",
    replies_title: "پاسخ‌ها به نظرات شما",
    replies_subtitle: "نظرات شما که دیگر اعضا به آن‌ها پاسخ داده‌اند، جدیدترین در ابتدا.",
    no_replies: "هنوز کسی به نظرات شما پاسخ نداده است.",
    on_post: "روی این پست",
    your_comment: "نظر شما",
    edit_category: "ویرایش دسته‌بندی",
    edit_topic: "ویرایش موضوع",
    moderators_subtitle: "مدیران و ناظرانی که این کامیونیتی را اداره می‌کنند.",
    bot_subtitle: "یک کانال تلگرام را به این کامیونیتی متصل کنید.",
    manage_team: "تیم",
    manage_integrations: "اتصال‌ها",
    manage_profile_hint: "نام، توضیح و لوگویی که اعضا می‌بینند.",
    manage_participation_hint: "چه کسانی می‌توانند موضوع بسازند و فایل پیوست کنند.",
    manage_discovery_hint: "رفتار موتورهای جست‌وجو با لینک‌ها و اینکه کامیونیتی‌های دیگر بتوانند موضوع‌های شما را جاسازی کنند.",
    manage_rules_hint: "قوانینی که اعضا پیش از ارسال پست می‌خوانند.",
    bot_title: "کانال تلگرام",
    bot_intro: "موضوع‌ها و پاسخ‌های تازه با لینک بازگشت به کامیونیتی در کانال شما منتشر می‌شوند.",
    bot_status_live: "در حال انتشار",
    bot_status_paused: "متوقف",
    bot_status_none: "متصل نشده",
    bot_unavailable: "انتشار در تلگرام فعلاً در دسترس نیست.",
    bot_paused_notice: "انتشار در این کانال خاموش است. اگر خودتان آن را خاموش نکرده‌اید، نام کاربری کانال و دسترسی ربات را بررسی کنید، سپس انتشار را روشن و ذخیره کنید.",
    bot_errors: "{count} ارسال ناموفق. با رسیدن به {limit}، انتشار تا ذخیره‌ی دوباره متوقف می‌شود.",
    bot_step_add: "ربات را به کانال اضافه کنید",
    bot_step_add_help: "آن را مدیر کانال کنید و اجازه‌ی ارسال پیام بدهید.",
    bot_copy: "کپی نام کاربری ربات",
    bot_step_channel: "نام کاربری کانال را وارد کنید",
    bot_step_channel_help: "نام کاربری عمومی کانال. لینک t.me هم پذیرفته می‌شود.",
    bot_lock: "قفل نام کاربری کانال",
    bot_unlock: "ویرایش نام کاربری کانال",
    bot_step_publish: "انتشار پست‌های تازه",
    bot_step_publish_help: "برای توقف انتشار بدون حذف کانال، خاموشش کنید.",
    bot_open_channel: "باز کردن کانال",
    cross_shared: "در کامیونیتی‌های دیگر هم به اشتراک گذاشته شده",
    cross_code: "دریافت کد اشتراک",
    insights_error: "بارگیری آمار انجام نشد.",
    insights_period: "بازه‌ی آمار",
    days_short: "{days} روز",
    plus_today: "+{count} امروز",
    none_today: "امروز هیچ",
    new_topics: "موضوع جدید",
    daily_activity: "پست‌ها و نظرات روزانه",
    today: "امروز",
    total_count: "{count} در مجموع",
    post_types: "نوع پست‌ها",
    posts_count: "{count} پست",
    member_actions: "فعالیت اعضا",
    member_actions_subtitle: "ذخیره، اشتراک‌گذاری و نظارت",
    deleted_posts: "پست‌های حذف‌شده",
    on: "روشن",
    off: "خاموش",
    topic_actions: "اقدامات موضوع",
    verified: "تأییدشده",
    role_admin: "مدیر",
    role_moderator: "ناظر",
    role_starter: "شروع‌کننده",
    search_topic: "جستجو در این موضوع",
    posts_filter: "نمایش پست‌ها",
    focus_mode: "حالت تمرکز: پنهان کردن جزئیات پست",
  },
};
