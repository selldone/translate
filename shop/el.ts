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
  product_embed: {
    buy_in_store: "Αγορά στο κατάστημα",
    buy_handoff: "Συνεχίστε στο κατάστημα για να ολοκληρώσετε την αγορά σας.",
    open_image: "Άνοιγμα εικόνας προϊόντος",
    select_media: "Επιλογή πολυμέσου {number}",
    previous_media: "Προηγούμενο πολυμέσο",
    next_media: "Επόμενο πολυμέσο",
    price_unavailable: "Η τιμή δεν είναι διαθέσιμη",
    price_unavailable_help: "Η τιμή για αυτή την επιλογή δεν είναι διαθέσιμη. Ανοίξτε το κατάστημα για να δείτε την τρέχουσα τιμή.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Πολύ φτωχό", "Φτωχός", "Κανονικός", "Καλός", "Εξοχος"],

  /** @see SFooterSection **/
  footer: {
    map: "Χάρτης",
    email: "ΗΛΕΚΤΡΟΝΙΚΗ ΔΙΕΥΘΥΝΣΗ",
    phone: "Τηλέφωνο",
    address: "Διεύθυνση",

    copyright:
      "Η χρήση του περιεχομένου μόνο για μη εμπορικούς σκοπούς και με αναφορά στην πηγή (σύνδεσμος με {shop_title}). Όλα τα δικαιώματα διατηρούνται στο {shop_title}.",
    powered_by: "Τροφοδοτείται από",
    privacy: "Πολιτική απορρήτου",
    term_of_use: "Οροι χρήσης",
    shop_app_setting: "Ρύθμιση καταστήματος & GDPR",

    dialog_setting: {
      title: "Ρύθμιση εφαρμογών καταστήματος",
      app_list: "Κατάλογος εφαρμογών",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Εξαντλημένα",
    review_unit: "Ανασκόπηση",
    not_original: "Όχι πρωτότυπο",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Φίλτρο",
    native: {
      title: "Είσοδος εφαρμογής",
      message:
        "Αυτή η εφαρμογή απαιτεί πρόσβαση στις πληροφορίες του λογαριασμού σας στο κατάστημα. Αυτό περιλαμβάνει πρόσβαση στο όνομα, τον αριθμό επικοινωνίας, τη διεύθυνση, το ηλεκτρονικό ταχυδρομείο, το ιστορικό παραγγελιών, καθώς και τη δυνατότητα υποβολής παραγγελιών και δημοσίευσης σχολίων σε αυτό το κατάστημα.",
      message_bold:
        "Βεβαιωθείτε ότι χρησιμοποιείτε την επίσημη εφαρμογή καταστήματος για να εισέλθετε σε αυτό το κατάστημα.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ταξινόμηση κατά",
    title_small: "Ταξινόμηση κατά..",
    nothing: "Τίποτα",
    most_views: "Οι περισσότερες προβολές",
    most_likes: "Δημοφιλέστερος",
    most_recent: "Νεότερο",
    most_sell: "Καλύτερη πώληση",
    cheapest: "φθηνότερο",
    most_expensive: "Πιο ακριβά",
    only_available: "Διαθέσιμος",
    view_mode: {
      normal: "Κανονικός",
      grid: "Πλέγμα",
      list: "Λίστα",
      insta: "Στυλ Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Απομίμηση",
    action: "Δημοπρασία",
    compare_limit: "Όριο 10 ειδών",
    compare_add: "Προσθήκη στη Σύγκριση",
    compare_be_in_list: "Στη λίστα σύγκρισης",

    type: "Τύπος",
    brand: "Μάρκα",
    category: "Κατηγορία",
    discount: "Εκπτωση",
    track_price: "Παρακολούθηση τιμής",
    waiting_for_auction: "Αναμονή για τη δημοπρασία;",
    inform_auction: "Πες μου για τη δημοπρασία",
    return_in_days: "{days} Ημέρες επιστροφής εγγύησης",
    support24h7: "Υποστήριξη 24 ώρες 7 ημέρες",
    support_normal: "Υποστήριξη ωραρίου εργασίας",
    original_guarantee: "Πρωτότυπη εγγύηση",
    cod_payment: "Υποστήριξη με αντικαταβολή",

    pros: "Πλεονεκτήματα",
    cons: "Μειονεκτήματα",

    external_link: "Διαβάστε περισσότερα",
    notifications: {
      congratulation: "Συγχαρητήρια",
      waiting_list_add_success:
        "Θα σας ειδοποιήσουμε όταν αυτό το προϊόν δημοπρατηθεί.",
      waiting_list_delete_success: "Βγήκατε από τη λίστα αναμονής της δημοπρασίας.",
    },

    offer_message: "Αγοράστε {min_quantity} Λάβετε έκπτωση {percent}% για αυτά τα είδη",
    up_to: "Έως {per_order}x ανά παραγγελία",
    get_free: "ΑΠΟΚΤΗΣΕΤΕ ΔΩΡΕΑΝ",
    get_off: "ΚΕΡΔΙΣΤΕ ΕΚΠΤΩΣΗ {percent}%",
    select_a_vendor_message: "Επιλέξτε έναν προμηθευτή.",
    product_description_header: "Παρουσιάζοντας το {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Χρεωνόμενη ποσότητα · {count} {unit}",
    estimated_total: "Εκτιμώμενο σύνολο",
    enter_area: "Εισαγάγετε πλάτος και μήκος",
    enter_volume: "Εισαγάγετε πλάτος, μήκος και ύψος",
    check_dimensions: "Ελέγξτε τις επισημασμένες διαστάσεις",
    minimum_size: "Ελάχιστη χρέωση · {count} {unit}",
    invalid_dimension: "Εισαγάγετε {range} {unit}",
    min_dimension: "Τουλάχιστον {min} {unit}",
    max_dimension: "Έως {max} {unit}",
    size_unavailable: "Αυτό το μέγεθος είναι εκτός της διαθέσιμης ποσότητας. Ελέγξτε τις διαστάσεις.",
    update_size: "Ενημέρωση μεγέθους στο καλάθι",
    waiting_for_availability: "Αναμονή για διαθεσιμότητα",
    inform_me_when_available: "Περιμένετε αυτό;",
    pay_buy: "Πληρώστε & Αγορά",
    quantity: "μετρώ",
    quantity_in_basket: "Είδη στο καλάθι",
    count_unit: "Χ",
    remove: "Αφαιρώ",
    add_to_basket: "Προσθήκη στο καλάθι",
    buy: "Αγορά",
    subscribe_now: "Εγγραφείτε τώρα",
    unsubscribe: "Απεγγραφή",
    select_a_subscription_plan: "Επιλέξτε πρώτα ένα σχέδιο!",
    manage_subscriptions: "Διαχείριση συνδρομών",
    notifications: {
      inform_add_success: "Θα σας ενημερώσουμε όταν είναι διαθέσιμο.",
      inform_remove_success: "Έχετε αφαιρεθεί από τη λίστα αναμονής.",
    },
    zip_pin_input: "Ταχ. κώδικας / PIN",
    zip_pin_not_available_msg: "Δεν είναι διαθέσιμο σε αυτήν την τοποθεσία!",
    zip_pin_placeholder: "Επιλέξτε ταχ. κώδικα/PIN...",
    sales_location: "Από πού αγοράζετε;",
    sales_location_country: "Χώρα",
    sales_location_state: "Πολιτεία ή περιοχή",
    sales_location_postal: "Ταχυδρομικός κώδικας",
    sales_location_use: "Χρήση αυτής της τοποθεσίας",
    sales_location_saved: "Η τοποθεσία επιλέχθηκε",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Ανασκόπηση",
    spec: "Προδιαγραφές",
    comments: "Σχόλια",
    price: "Τιμή",
    rate: "Τιμή",
    comment: "Σχόλιο",
    warranty: "Εγγύηση",
    return_policy: "ΠΟΛΙΤΙΚΗ ΕΠΙΣΤΡΟΦΗΣ ΠΡΟΪΟΝΤΩΝ",
    guide: "Οδηγός",
    shipping: "Αποστολή",
    related_products_title: "Σχετικά προϊόντα",
    related_categories_title: "Ανακαλύψτε σε συλλογές",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Ιστορικό παραγγελιών",
      profile: "Το ΠΡΟΦΙΛ μου",
      favorites: "Αγαπημένα Αντικείμενα",
      gift_cards: "Δωροκάρτες",
      return_requests: "Επιστρεφόμενες παραγγελίες",
      basket: "Καλάθι αγορών",
    },
    user_menu: {
      my_shops: "Τα καταστήματά μου",
      go_to_admin: "Διαχείριση {shop_name}",
      exit_from: "Αποσύνδεση {shop_name}",
      logout_failed: "Η αποσύνδεση απέτυχε. Δοκιμάστε ξανά.",
      chips: "{chips} Τσιπ",
    },
    login_to_shop: "Σύνδεση στο κατάστημα",
    login_to_shop_short: "Σύνδεση",
    item_in_basket_message: "{count} Αυτό το προϊόν βρίσκεται στο καλάθι σας.",
    search_title: "Αναζήτηση στο κατάστημα {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Καροτσάκι",
    basket_is_empty: "Το καλάθι σας είναι άδειο.",
    total_price: "Σύνολο",
    view_basket: "Το καλάθι σας",
    more: "Περισσότερο ...",
    accept_and_pay: "ολοκλήρωση παραγγελίας",
    items: "Αντικείμενο(α)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Απορρίφθηκε",
    table: {
      code: "Κωδικός παραγγελίας",
      reserved: "Ημερομηνία",
      delivery_state: "Κατάσταση παράδοσης",
      price: "Συνολικό ποσό",
      status: "Κατάσταση πληρωμής",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Κωδικός παραγγελίας",
      items: "Είδη",
      reserved: "Ημερομηνία",
      delivery_state: "Τελευταία κατάσταση",
      price: "Συνολικό ποσό",
      status: "Κατάσταση πληρωμής",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Δωροκάρτα",
      comments: "Σχόλια",
      favorites: "Αγαπημένα",
      return_requests: "Επιστροφές",
      addresses: "Διευθύνσεις",
      profile: "Προφίλ",
      orders: "Παραγγελίες",
      wallets: "Πορτοφόλια",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Τα πορτοφόλια μου",
    subtitle: "Αν είστε επιλέξιμοι και υπάρχει ενεργό πρόγραμμα επιστροφής χρημάτων, ένα μέρος της παραγγελίας σας θα πιστωθεί στο πορτοφόλι σας. Μπορείτε να χρησιμοποιήσετε αυτά τα χρήματα στην επόμενη αγορά σας."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Υπόλοιπο πορτοφολιού μου',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Σειρά",

    hero: {
      placed: "Υποβλήθηκε στις {date}",
      items: "{count} είδος | {count} είδη",
      track: "Παρακολούθηση δέματος",
      cancel_countdown: "Χρόνος που απομένει πριν ακυρωθεί η παραγγελία:",
      pay: { title: "Ολοκληρώστε την πληρωμή σας", lead: "Η παραγγελία σας αποθηκεύτηκε. Πληρώστε τώρα και θα τη στείλουμε στον πωλητή." },
      review: { title: "Η παραγγελία ελήφθη", lead: "Ο πωλητής εξετάζει την παραγγελία σας και θα την επιβεβαιώσει σύντομα." },
      confirmed: { title: "Η παραγγελία επιβεβαιώθηκε", lead: "Ο πωλητής επιβεβαίωσε την παραγγελία σας και θα αρχίσει να την ετοιμάζει." },
      preparing: { title: "Η παραγγελία σας ετοιμάζεται", lead: "Ο πωλητής ετοιμάζει την παραγγελία σας." },
      sent: { title: "Έρχεται προς εσάς", lead: "Η παραγγελία σας απεστάλη. Παρακολουθήστε τη με τα στοιχεία παρακολούθησης παρακάτω." },
      pickup: { title: "Έτοιμη για παραλαβή", lead: "Η παραγγελία σας σάς περιμένει στο σημείο παραλαβής." },
      pickup_action: "Στοιχεία παραλαβής",
      delivered: {
        title: "Παραδόθηκε",
        lead: "Η παραγγελία σας ολοκληρώθηκε. Σας ευχαριστούμε για την αγορά σας.",
        lead_dated: "Η παραγγελία σας παραδόθηκε στις {date}.",
        lead_return: "Τα επιλέξιμα είδη μπορούν να επιστραφούν έως τις {date}.",
      },
      cancelled: { title: "Η παραγγελία ακυρώθηκε", lead: "Αυτή η παραγγελία ακυρώθηκε." },
    },

    credit_notes: {
      title: "Πιστωτικά τιμολόγια",
      invoice: "Αρχικό τιμολόγιο",
      issued: "Εκδόθηκε στις {date}",
      full: "Πλήρης επιστροφή χρημάτων",
      partial: "Μερική επιστροφή χρημάτων",
      preview: "Προβολή PDF",
      preview_named: "Προβολή PDF του πιστωτικού τιμολογίου {number}",
      download: "Λήψη PDF",
      download_named: "Λήψη PDF του πιστωτικού τιμολογίου {number}",
      unavailable: "Δεν ήταν δυνατή η φόρτωση των πιστωτικών τιμολογίων.",
      denied: "Τα πιστωτικά τιμολόγια δεν είναι διαθέσιμα με αυτή την πρόσβαση στην παραγγελία.",
      pdf_unavailable: "Δεν ήταν δυνατό το άνοιγμα αυτού του PDF. Δοκιμάστε ξανά.",
      retry: "Επανάληψη",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Πληρωμή",
      payment_waiting: "Αναμονή για πληρωμή",
      payment_completed: "επί πληρωμή",
      table: {
        title: "Τίτλος",
        amount: "Ποσό",
        description: "Περιγραφή",
      },
      total_payment: "Ποσό που καταβάλλεται",
      discount: "Εκπτωση",
      discount_code: "Κωδικός έκπτωσης",
      delivery_fee: "Κόστος αποστολής",
      delivery_fee_after: "Δεν πληρώνεται η παράδοση",

      total_price: "Συνολική Τιμή Ειδών",
      total_items_discount: "Έκπτωση σε είδη",
      total_price_after_offers: "Σύνολο μετά την υποβολή προσφορών",
      total_order_price_before_tax: "Συνολική τιμή προ φόρων",

      buyer_payment: "Ποσό πληρωμής αγοραστή",

      payment_is_in_require_capture_message:
        "Έχουμε λάβει την πληρωμή σας, αλλά δεν έχει οριστικοποιηθεί ακόμη.",
      settle_the_earlier_bill_first: "Εξοφλήστε πρώτα τον προηγούμενο λογαριασμό!",
      total: "Σύνολο",
      invoice_pdf: "Λήψη τιμολογίου (PDF)",
      details: "Στοιχεία πληρωμής",
      subscribed: "Η συνδρομή είναι ενεργή",
      unsubscribed: "Η συνδρομή ακυρώθηκε",
      not_paid_yet: "Δεν έχει πληρωθεί ακόμη",
      cash_review_pending: "Η πληρωμή με μετρητά ελέγχεται",
      by_subscription: "Μέσω συνδρομής",
      portal: "Διαχείριση συνδρομής",
      portal_note: "Ιστορικό χρεώσεων, τρέχοντα προγράμματα και αποθηκευμένοι τρόποι πληρωμής.",
    },
    billing: {
      title: "Στοιχεία χρέωσης",
      tax_id: "ΑΦΜ",
    },
    chat: {
      empty: "Έχετε ερωτήσεις για αυτή την παραγγελία; Στείλτε μήνυμα στον πωλητή εδώ.",
      placeholder: "Γράψτε ένα μήνυμα στον πωλητή",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Ο πελάτης δεν εμφανίστηκε",
      your_timezone: "Η ζώνη ώρας σας",
      provider_time: "Ώρα παρόχου",
      add_to_calendar: "Προσθήκη στο ημερολόγιο",
      appointment_reminder: "Στείλτε μου email μία ώρα πριν από το ραντεβού",
      title: "Πρόοδος υπηρεσίας",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Αιτήματα επιστροφής",
    },
    files: {
      scan_note: "Ελέγξτε τα αρχεία που κατεβάσατε με το πρόγραμμα προστασίας από ιούς πριν τα ανοίξετε.",
      count: "{count} αρχείο | {count} αρχεία",
      contact: "Επικοινωνία με το κατάστημα",
      paused: "Οι λήψεις είναι σε παύση.",
      paused_until: "Οι λήψεις είναι σε παύση έως τις {date}.",
      paused_note: "Το αρχείο σας είναι ασφαλές και η παραγγελία παραμένει στον λογαριασμό σας. Επικοινωνήστε με το κατάστημα.",
      paused_until_note: "Οι λήψεις του καταστήματος έχουν εξαντληθεί προς το παρόν. Το αρχείο σας είναι ασφαλές και η παραγγελία παραμένει στον λογαριασμό σας. Επικοινωνήστε με το κατάστημα αν χρειάζεστε ένα αρχείο νωρίτερα.",
      paused_list_note: "Επικοινωνήστε με το κατάστημα αν χρειάζεστε ένα αρχείο νωρίτερα.",
      gone: "Αυτό το αρχείο δεν είναι πλέον διαθέσιμο.",
      gone_note: "Επικοινωνήστε με το κατάστημα. Η παραγγελία και η απόδειξή της παραμένουν στον λογαριασμό σας.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Υπαναχώρηση από την παραγγελία",
      withdrawn: "Έχετε υπαναχωρήσει από αυτή την παραγγελία.",
      until: "Μπορείτε να υπαναχωρήσετε από αυτή την παραγγελία έως τις {date}.",
      expired: "Η προθεσμία υπαναχώρησης για αυτή την παραγγελία έχει λήξει.",
      expired_on: "Η προθεσμία υπαναχώρησης για αυτή την παραγγελία έληξε στις {date}.",
      no_auto_refund:
        "Η αυτόματη επιστροφή χρημάτων δεν υποστηρίζεται για αυτόν τον τρόπο πληρωμής. Επικοινωνήστε με τον πωλητή.",
      action: "Υπαναχώρηση από την παραγγελία",
      confirm_title: "Επιβεβαίωση υπαναχώρησης",
      confirm_message:
        "Με αυτή την ενέργεια ζητάτε πλήρη αυτόματη επιστροφή του ποσού που πληρώσατε. Αν η παραγγελία δεν έχει αποσταλεί, θα ακυρωθεί αυτόματα.",
      confirm_check:
        "Επιβεβαιώνω ότι θέλω να υπαναχωρήσω από αυτή την παραγγελία και ζητώ πλήρη επιστροφή χρημάτων.",
      confirm_action: "Επιβεβαίωση υπαναχώρησης",
      submitted: "Η υπαναχώρηση από την παραγγελία υποβλήθηκε.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Διανομή",
      subtitle: "Πληροφορίες αγοραστή",
      confirm_received_action: "Επιβεβαιώστε την παραλαβή προϊόντος",
      confirm_received_info:
        "Κάντε κλικ στο κουμπί επιβεβαίωσης εάν λάβατε την παραγγελία. Εάν χρειαστεί, θα μπορείτε να υποβάλετε μια παραπομπή εάν λάβετε επιβεβαίωση.",
      confirm_title: "Παραλάβατε την παραγγελία σας;",
      confirm_pickup_title: "Παραλάβατε την παραγγελία από το σημείο παραλαβής;",
      confirm_auto: "Διαφορετικά, θα ολοκληρωθεί αυτόματα {when}.",
      Recipient: "Παραλήπτης",
      bill: "Τιμολόγιο",
      name: "Ονομα",
      tel: "Τηλέφωνο",
      email: "ΗΛΕΚΤΡΟΝΙΚΗ ΔΙΕΥΘΥΝΣΗ",
      country: "Χώρα",
      state: "κατάσταση",
      city: "Πόλη",
      address: "Διεύθυνση",
      building_no: "Αριθμός κτισίματος",
      unit_no: "Αριθμός μονάδας",
      postal_code: "ΤΑΧΥΔΡΟΜΙΚΟΣ ΚΩΔΙΚΟΣ",
      description: "Περιγραφή",
      order_delivered: "Η παραγγελία έχει παραδοθεί.",
      delivery_time: "Ωρα παράδοσης",
      tracking_code: "Κώδικας παρακολούθησης",
      tracking_url: "URL παρακολούθησης",
      copy: "Αντιγραφή",
      copied: "Αντιγράφηκε",
      track_carrier: "Παρακολούθηση στον ιστότοπο της μεταφορικής",
      delivered_on: "Παραδόθηκε στις {date}.",
      picked_up_on: "Παραλήφθηκε στις {date}.",
      cancelled_before_ship:
        "Αυτή η παραγγελία ακυρώθηκε πριν αποσταλεί. Δεν θα παραδοθεί τίποτα.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Ενημερώσεις αποστολής",
        pickup_title: "Ενημερώσεις παραλαβής",
        carrier: "Αποστολή με",
        service: "Υπηρεσία αποστολής",
        courier: "Κούριερ του καταστήματος",
        store: "Παράδοση από το κατάστημα",
        call_courier: "Κλήση κούριερ",
        waiting: "Οι ενημερώσεις παρακολούθησης θα εμφανίζονται εδώ μόλις αποσταλεί η παραγγελία.",
        waiting_pickup:
          "Εδώ θα δείτε πότε η παραγγελία σας είναι έτοιμη για παραλαβή.",
        placed: "Η παραγγελία υποβλήθηκε",
        scheduled: "Προγραμματίστηκε παραλαβή από τη μεταφορική",
        sent_service: "Παραδόθηκε στη μεταφορική {carrier}",
        sent_courier: "Παραδόθηκε στον κούριερ",
        sent_store: "Απεστάλη από {seller}",
        ready: "Έτοιμη για παραλαβή",
        ready_note: "Η παραγγελία σας σάς περιμένει στο σημείο παραλαβής.",
        transit: "Σε μεταφορά",
        transit_service:
          "Η μεταφορική {carrier} μεταφέρει το δέμα σας. Οι νέες σαρώσεις θα εμφανίζονται εδώ.",
        transit_courier: "Ο κούριερ {carrier} είναι στον δρόμο με την παραγγελία σας.",
        transit_store:
          "Το κατάστημα {seller} παραδίδει μόνο του αυτή την παραγγελία. Αυτή η μέθοδος δεν έχει ζωντανή παρακολούθηση.",
        scan: "Ενημέρωση μεταφορικής",
        cod_paid: "Η πληρωμή εισπράχθηκε κατά την παράδοση",
        delivered: "Παραδόθηκε",
        delivered_note: "Παραδόθηκε στον παραλήπτη",
        picked_up: "Παραλήφθηκε",
        picked_up_note: "Παραλήφθηκε από το σημείο παραλαβής",
        returned: "Επιστράφηκε στον πωλητή",
        returned_note: "Το δέμα επιστράφηκε και δεν έφτασε σε εσάς.",
        canceled: "Η αποστολή ακυρώθηκε",
        canceled_note: "Ο πωλητής ή η μεταφορική ακύρωσε αυτή την αποστολή.",
        next_delivery: "Παράδοση",
        next_pickup: "Παραλαβή",
      },

      notifications: {
        confirm_delivery: "Η παραγγελία σας επιβεβαιώθηκε.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Εγγύηση πρωτοτυπίας των προϊόντων",
      return: "ΕΠΙΣΤΡΟΦΗ",
      return_item: "Επιστροφή είδους",
      customized: "Προσαρμοσμένο",
      waiting_confirm: "Αναμένεται επιβεβαίωση του είδους από τον πωλητή",
      returnable_until: "Επιστρέφεται έως τις {date}",
      return_requested: "Ζητήθηκε επιστροφή",
      view_request: "Προβολή αιτήματος",
      table: {
        product: "Ονομασία προϊόντος",
        count: "μετρώ",
        unit_price: "Τιμή μονάδας",
        total_price: "Συνολικό ποσό",
        discount: "Εκπτωση",
        final_price: "Τελική τιμή",
        returned: "Επέστρεψαν",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "ΕΠΙΣΤΡΟΦΗ",
    count_input: "Αριθμός επιστρεφόμενων αντικειμένων",
    count_input_message: "Πόσα είδη επιστρέφετε;",
    reason_input: "λόγος επιστροφής",
    reason_input_message: "Επιλέξτε τον λόγο για την επιστροφή αυτού του αντικειμένου.",
    note_input: "Περιγραφή",
    note_input_hint: "Περιγράψτε τον λόγο της επιστροφής..",
    note_input_message:
      "Περιγράψτε τον λόγο για την επιστροφή αυτού του αντικειμένου εάν χρειάζεται.",
    media_message:
      "Μπορείτε να ανεβάσετε εικόνα, ήχο ή βίντεο του προϊόντος εδώ για να λάβετε καλύτερη υποστήριξη για πληροφορίες κατάστασης προϊόντος. Η επιλογή του αρχείου θα αποσταλεί και θα επιβεβαιωθεί αυτόματα.",
    video: "βίντεο",
    voice: "Φωνή",
    add_action: "Αποστολή αιτήματος επιστροφής",
    notifications: "Το αίτημα επιστροφής σας έχει καταχωρηθεί με επιτυχία.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Σειρά",
    info: {
      title: "Αγορασμένο εικονικό προϊόν",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Τα προσωπικά μου στοιχεία",
    name: "Ονομα",
    email: "ΗΛΕΚΤΡΟΝΙΚΗ ΔΙΕΥΘΥΝΣΗ",
    tel: "Τηλ",
    identity: "Αυθεντικοποίηση",
    success_kyc: "Επαληθευμένο KYC",
    no_kyc: "Χωρίς KYC",
    club: "Επίπεδο Χρήστη",
    subscription: "Συνδρομή ειδήσεων",
    leave_shop: "Αποχωρήστε από αυτό το κατάστημα και αφαιρέστε όλους τους πελάτες σε επίπεδο",
    leave_shop_action: "Αφήστε το κατάστημα",
    edit_personal_info: "Επεξεργασία προσωπικών στοιχείων",
    leave_dialog: {
      title: "Αφήστε το κατάστημα",
      message:
        "Η κατάργηση της εγγραφής σε αυτό το κατάστημα δεν θα διαγράψει τις πληροφορίες και τα αρχεία της παραγγελίας σας.",
      action: "Αδεια",
    },
    notifications: {
      leave_success: "Αφήστε το κατάστημα",
    },
    club_table: {
      discount: "Εκπτωση",
      limit: "Οριο",
      currency: "Νόμισμα",
      free_shipping: "Δωρεάν αποστολή",
    },

    my_profile: {
      title: "Το προφίλ μου",
      subtitle: "Αυτές είναι οι πληροφορίες του προφίλ πελάτη μου για το κατάστημα.",
      edit_action: "Επεξεργασία προφίλ"
    },
    subscribe_status: {
      subscribed: "Έχω εγγραφεί για να λαμβάνω τα τελευταία νέα και προσφορές μέσω ηλεκτρονικού ταχυδρομείου.",
      unsubscribed: "Δεν έχω εγγραφεί για να λαμβάνω νέα ή προσφορές μέσω ηλεκτρονικού ταχυδρομείου."
    },
    my_club: {
      subtitle: "Το επίπεδο του κλαμπ μου και τα οφέλη του."
    },
    kyc: {
      subtitle: "Αυτές είναι οι παγκόσμιες πληροφορίες ταυτοποίησής μου."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Προκαταβολή κράτησης",
    deposit_preview: {
      now: "Προκαταβολή τώρα",
      confirms: "Ο πωλητής επιβεβαιώνει",
      manual: "Χωρίς αυτόματη χρέωση",
      later: "Πληρωμή μετά την επιβεβαίωση",
      note: "Η προκαταβολή αφαιρείται από το σύνολο. Πληρώστε το υπόλοιπο στη σελίδα της παραγγελίας σας.",
      refunds: "Επιστροφή προκαταβολής",
      rate: "{percent}% της προκαταβολής σας",
      kept: "Ο πωλητής κρατά",
    },
    service_balance: "Υπόλοιπο μετά την επιβεβαίωση του πωλητή",
    service_cancel_refund: "Επιστροφή σε περίπτωση ακύρωσης",
    service_no_show_refund: "Επιστροφή σε περίπτωση μη προσέλευσης",
    service_other_refund: "Οι υπόλοιπες πληρωμές επιστρέφονται πλήρως.",
    service_deposit_separate: "Παραγγείλτε ξεχωριστά τις υπηρεσίες που απαιτούν προκαταβολή.",
    vendor_service_contact_notice: "Οι πωλητές που διεκπεραιώνουν αυτή την παραγγελία βλέπουν το email σας και τυχόν όνομα ή αριθμό τηλεφώνου που θα συμπληρώσετε.",
    order_summary: "Σύνοψη παραγγελίας",
    bill_unavailable: "Δεν μπορέσαμε να υπολογίσουμε το σύνολο.",
    retry_bill: "Δοκιμάστε ξανά",
    title: "Καλάθι αγορών",
    total_price: "Συνολικό ποσό",
    shipping: "Κόστος αποστολής",
    free_shipping: "Δωρεάν αποστολή",
    shipping_not_pay: "Δεν περιλαμβάνονται",
    total_discount: "Συνολική έκπτωση",
    customer_club: "Μέλος της Λέσχης Πελατών",
    customer_club_discount: "Έκπτωση μέλους",
    final_price: "Τελική πληρωμή",
    lead_time: "Ωρα προετοιμασίας",
    lead_time_unit: "Ωρα",
    receive_time: "Προτιμώμενος χρόνος παράδοσης",
    select_time: "Επιλέξτε Χρόνος Παράδοσης",
    no_select_time: "Οσο το δυνατόν συντομότερα",
    transportation_type: "Τύπος αποστολής",
    days_input: "Ημέρες παράδοσης",
    days_input_label: "Μέρες",
    days_input_no_data: "Επιλέξτε τουλάχιστον μία ημέρα",
    time_input: "Ωρα παράδοσης",
    time_input_label: "Παράδοση στο",
    time_input_label_no_data: "Επιλέξτε τουλάχιστον ένα χρονικό διάστημα",
    support_cod: "Με αντικαταβολή",
    not_support_cod: "Δεν μπορώ να πληρώσω τοπικά!",
    final_confirm_action: "Τελική επιβεβαίωση παραγγελίας",
    pay_and_complete_action: "Πλήρωσε τώρα",
    pre_confirm_service: "Υποβολή αιτήματος",
    cross_selling_discount: "Έκπτωση συλλογής",

    errors: {
      no_address: "Επιλέξτε τη διεύθυνση στην οποία θέλετε να αποσταλεί η παραγγελία σας.",
      no_phone: "Εισαγάγετε έναν αριθμό επικοινωνίας για να συντονίσετε την παραλαβή των εμπορευμάτων.",
      select_billing_country: "Επιλέξτε τη χώρα χρέωσής σας",
      select_billing_state: "Επιλέξτε τη φορολογική σας περιοχή",
    },
    same_billing_address: "Στοιχεία χρέωσης ίδια με τα στοιχεία παραλήπτη",
    invoice_recipient: "Παραλήπτης τιμολογίου",
    same_billing_address_desc:
      "Η διεύθυνση χρέωσης είναι ίδια με τη διεύθυνση αποστολής.",
    custom_billing_info: "Διαφορετικές πληροφορίες χρέωσης",
    custom_billing_info_desc:
      "Μπορείτε να εισαγάγετε τον ΑΦΜ σας και να ορίσετε διαφορετική διεύθυνση χρέωσης.",
    basket_empty: "Το καλάθι είναι άδειο",
    browse_products: "Συνέχεια αγορών",
    extra_shipping_count: "Θα λάβετε {count} πακέτα.",
    select_location_error:
      "Βρείτε τον τόπο παραλαβής της αποστολής στον χάρτη και κάντε κλικ στην ένδειξη στη μέση του χάρτη για να προσδιορίσετε την ακριβή διεύθυνση του παραλήπτη.",

    billing_business_desc: "Είναι ένας επαγγελματικός λογαριασμός με ΑΦΜ.",
    billing_personal_desc: "Είναι προσωπικός λογαριασμός.",
    business_vat: {
      enter_details: "Εισαγάγετε στοιχεία τιμολόγησης",
      street_address: "Οδός και αριθμός",
      number_hint: "Για την επαλήθευση ΑΦΜ ΦΠΑ στην ΕΕ, συμπεριλάβετε το πρόθεμα της χώρας.",
      verification_details:
        "Η επαλήθευση στέλνει τον ΑΦΜ ΦΠΑ και τα στοιχεία της επιχείρησής σας στο Σύστημα Ανταλλαγής Πληροφοριών ΦΠΑ (VIES) της ΕΕ.",
      verify: "Επαλήθευση ΑΦΜ ΦΠΑ",
      complete_details: "Για την επαλήθευση, εισαγάγετε την καταχωρισμένη επωνυμία της επιχείρησης και την πλήρη διεύθυνση τιμολόγησης.",
      verified: "Ο ΑΦΜ ΦΠΑ και τα στοιχεία της επιχείρησης επαληθεύτηκαν. Σε αυτή την παραγγελία ισχύουν οι κανονικοί φορολογικοί κανόνες.",
      reverse_charge: "Ο ΑΦΜ ΦΠΑ επαληθεύτηκε. Στα επιλέξιμα είδη αυτής της παραγγελίας εφαρμόζεται η αντίστροφη επιβάρυνση.",
      invalid: "Δεν ήταν δυνατή η επικύρωση του ΑΦΜ ΦΠΑ. Ελέγξτε τον αριθμό και τη χώρα. Ισχύουν οι κανονικοί φορολογικοί κανόνες.",
      unavailable: "Η επαλήθευση ΑΦΜ ΦΠΑ δεν είναι προσωρινά διαθέσιμη. Ισχύουν οι κανονικοί φορολογικοί κανόνες.",
      identity_unconfirmed: "Το VIES δεν μπόρεσε να επιβεβαιώσει αυτά τα στοιχεία της επιχείρησης. Ελέγξτε την καταχωρισμένη επωνυμία και διεύθυνση. Ισχύουν οι κανονικοί φορολογικοί κανόνες.",
      not_eligible: "Αυτή η παραγγελία δεν πληροί τις προϋποθέσεις για επαλήθευση ΑΦΜ ΦΠΑ στην ΕΕ. Ισχύουν οι κανονικοί φορολογικοί κανόνες.",
      save_failed: "Δεν ήταν δυνατή η αποθήκευση των αλλαγών στα στοιχεία τιμολόγησης.",
      retry_save: "Επανάληψη αποθήκευσης",
    },
    removed_items: {
      title: "Δεν περιλαμβάνεται σε αυτήν την παραγγελία",
      hint: "Μπορείτε ακόμη να αγοράσετε τα υπόλοιπα είδη στο καλάθι σας. Αν η τοποθεσία ή η διεύθυνσή σας είναι λάθος, διορθώστε την και το είδος θα επιστρέψει στο καλάθι.",
    },

    no_billing_title: "Χωρίς χρέωση",
    no_billing_desc: "Αφήστε κενή τη διεύθυνση χρέωσης.",

    can_pay_cod_message:"Μπορείτε να πληρώσετε αυτήν την παραγγελία με μετρητά κατά την παράδοση.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "Χ",
    lead_unit: "Ωρα",
    count_input: "μετρώ",
    edit_add_ons: "Επεξεργασία πρόσθετων",

    price_changed: "Η τιμή έχει αλλάξει. νέα τιμή:",
    offer: "Λάβετε {count}x προϊόν κατά {percent}% έκπτωση",
    offer_free: "Αποκτήστε {count}x δωρεάν",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Οι διευθύνσεις μου",
    subtitle:"Δείτε εδώ τις αποθηκευμένες διευθύνσεις σας και προσθέστε εύκολα μια νέα.",
    new_action: "Νέα διεύθυνση",
    receiver: "Παραλήπτης",
    address: "Διεύθυνση",
    building_no: "πινακίδα κυκλοφορίας",
    building_unit: "μονάδα",
    postcode: "ΤΑΧΥΔΡΟΜΙΚΟΣ ΚΩΔΙΚΟΣ",
    tel: "Τηλ",
    description: "Σημείωση",

    map: {
      title: "Οι διευθύνσεις μου",
      confirm: "Εγγραφή διεύθυνσης",
      address_type: "Διεύθυνση",
      receptor_type: "Παραλήπτης",
    },
    add_dialog: {
      title: "Όνομα νέας διεύθυνσης",
      message: "Εισαγάγετε έναν τίτλο για μια νέα διεύθυνση.",
      address_name_input: "Διεύθυνση (απαιτείται)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Αιτήματα επιστροφής",
    subtitle:"Δείτε εδώ τα αιτήματα επιστροφής σας. Για είδη με πολιτική επιστροφών, μπορείτε να υποβάλετε αίτημα επιστροφής στη σελίδα της παραγγελίας.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Λίστα επιθυμιών",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Τα σχόλιά μου",
    first_post: "Πρώτη ανάρτηση",
    last_edit: "Τελευταία επεξεργασία",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Οι δωροκάρτες μου",
    add_action: "Προσθήκη κάρτας",
    add_card_dialog: {
      title: "Προσθήκη δωροκάρτας",
      message:
        "Εισαγάγετε τον αριθμό της κάρτας και τον κωδικό ασφαλείας. Μια δωροκάρτα θα προστεθεί στον λογαριασμό σας.",
      card_number_input: "Αριθμός κάρτας",
      info: "Σημείωση: Κατά την αγορά από το κατάστημα, θα εμφανιστεί η δυνατότητα πληρωμής με δωροκάρτες. Κάνοντας αυτήν την επιλογή, το ποσό του υπολοίπου ανανέωσης θα αφαιρεθεί από το ποσό της παραγγελίας.",
      add_action: "Εγγραφή κάρτας",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Συγκρίνετε το προϊόν",
    action_button: "Συγκρίνω",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Δεν προστέθηκαν προϊόντα στη λίστα σύγκρισης.",
      price: "Τιμή",
      type: "Τύπος",
      brand: "Μάρκα",
      warranty: "Εγγύηση",
      variants_comparison: "Συγκρίνετε παραλλαγές προϊόντων",
      spec: "Τεχνικές προδιαγραφές",
      pros: "Πλεονεκτήματα",
      cons: "Μειονεκτήματα",
      user_review: "Σχόλια χρηστών",
      rating: "Εκτίμηση",
      rating_count: "Αριθμός κριτικών",
      info: "Μπορείτε να μοιραστείτε αυτόν τον πίνακα σύγκρισης προϊόντων με τους φίλους σας στέλνοντας τον παρακάτω σύνδεσμο ή να αποκτήσετε πρόσβαση αργότερα αποθηκεύοντας αυτόν τον σύνδεσμο.",
      copy_action: "Αντιγραφή συνδέσμου σύγκρισης",
      check_list: ["Ναί", "Έχει"],
      cross_list: ["Οχι", "Δεν έχει"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Μόνο πρωτότυπα",
    only_has_discount: "Μόνο με έκπτωση",
    price_range: "Εύρος τιμών",
    brands: "Μάρκα",
    main_shop_page: "Κεντρική σελίδα καταστήματος",
    home: "Σπίτι",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Αγαπητέ {user}, Έχετε αγοράσει αυτό το προϊόν. Ποια είναι η γνώμη σας σχετικά με αυτό το προϊόν;",
    notification: {
      title: "Συγχαρητήρια",
      message: "Το σχόλιό σας έχει καταγραφεί.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Ιστολόγιο",
    add_new_blog: "Νέο Ιστολόγιο",
    popular: "Δημοφιλής",
    topics: "Θέματα",
    suggestions: "Προτάσεις",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Σχετικά με εμάς",
    terms: "Οροι χρήσης",
    privacy: "Πολιτική απορρήτου",
    contact_us: "Επικοινωνήστε μαζί μας",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Φόρμα επικοινωνίας",
    name: "Ονομα",
    email: "ΗΛΕΚΤΡΟΝΙΚΗ ΔΙΕΥΘΥΝΣΗ",
    phone: "Τηλέφωνο",
    message: "Μήνυμα",
    notifications: {
      success: "Το μήνυμα σας εστάλει.",
    },
    submitted_title: "Σας ευχαριστούμε που επικοινωνήσατε μαζί μας!",
    submitted_message:
      "Εκτιμούμε το χρόνο σας για να επικοινωνήσετε μαζί μας. Το μήνυμά σας έχει ληφθεί και η ομάδα μας το εξετάζει αυτήν τη στιγμή. Θα απαντήσουμε το συντομότερο δυνατό και σας ευχαριστούμε για την υπομονή σας αυτό το διάστημα. Το ενδιαφέρον και τα σχόλιά σας είναι σημαντικά για εμάς και δεσμευόμαστε να σας παρέχουμε την καλύτερη δυνατή υποστήριξη.",
  },
  store_chat: {
    title: "Συνομιλία",
    open_chat: "Συνομιλήστε μαζί μας",
    close: "Κλείσιμο συνομιλίας",
    write: "Γράψτε ένα μήνυμα",
    photo: "Προσθήκη φωτογραφίας",
    photo_sign_in: "Συνδεθείτε για να προσθέσετε φωτογραφία",
    photo_invalid: "Επιλέξτε μια φωτογραφία PNG, JPEG ή WebP έως 5 MB.",
    photo_label: "Φωτογραφία",
    remove_photo: "Αφαίρεση φωτογραφίας",
    emoji: "Emoji",
    hello: "Γεια σας {name},",
    hello_guest: "Γεια σας,",
    help: "πώς μπορούμε να βοηθήσουμε;",
    open: "Ανοιχτά τώρα",
    open_until: "Ανοιχτά τώρα, έως {time}",
    closed: "Κλειστά τώρα",
    closed_until: "Κλειστά, ανοίγουμε: {time}",
    back_at: "Επιστρέφουμε: {time}",
    day_time: "{day} στις {time}",
    answer_minutes: "Συνήθως απαντάμε μέσα σε λίγα λεπτά",
    answer_hours: "Συνήθως απαντάμε μέσα σε μία ώρα | Συνήθως απαντάμε μέσα σε {count} ώρες",
    answer_days: "Συνήθως απαντάμε μέσα σε μία ημέρα | Συνήθως απαντάμε μέσα σε {count} ημέρες",
    answer_morning: "Απαντάμε το πρωί",
    answer_open: "Θα απαντήσουμε όταν ανοίξουμε ξανά",
    team: "Εδώ απαντά: {names} | Εδώ απαντούν: {names}",
    answered: "{name}: σας απάντησε",
    typing: "Πληκτρολογεί…",
    from: "{name} από {shop}",
    about: "Σχετικά με: {name}",
    this_product: "Αυτό το προϊόν",
    order: "Παραγγελία {code}",
    quick: "Γρήγορες απαντήσεις",
    conversations: "Οι συνομιλίες σας",
    sign_in: "Σύνδεση",
    sign_in_help: "Δείτε τις συνομιλίες και τις παραγγελίες σας",
    fresh: "Νέα συνομιλία",
    start: "Έναρξη νέας συνομιλίας",
    end: "Τέλος συνομιλίας",
    ended: "Η συνομιλία έληξε: {day}",
    rate: "Πώς τα πήγαμε;",
    rate_help: "{name} και η ομάδα βλέπουν την αξιολόγησή σας.",
    rate_help_team: "Η ομάδα μας βλέπει την αξιολόγησή σας.",
    thanks: "Ευχαριστούμε!",
    rate_1: "Κακή",
    rate_2: "Μέτρια",
    rate_3: "Εντάξει",
    rate_4: "Καλή",
    rate_5: "Τέλεια",
    where: "Πού να σας απαντήσουμε;",
    where_help: "Η απάντησή μας έρχεται εδώ και με email.",
    name: "Το όνομά σας",
    send_message: "Αποστολή μηνύματος",
    sent_title: "Το μήνυμα στάλθηκε",
    away: "Τώρα είμαστε κλειστά. Η απάντησή μας έρχεται και με email.",
    away_until: "Τώρα είμαστε κλειστά, ανοίγουμε: {time}. Η απάντησή μας έρχεται και με email.",
    sent: "Στάλθηκε",
    not_sent: "Δεν στάλθηκε",
    retry: "Δοκιμάστε ξανά",
    copy_code: "Αντιγραφή κωδικού",
    off: "έκπτωση",
    use_in_cart: "Χρήση στο καλάθι",
    used: "Εφαρμόστηκε στο καλάθι σας",
    cart_empty: "Προσθέστε πρώτα ένα προϊόν στο καλάθι σας και μετά χρησιμοποιήστε τον κωδικό.",
    from_price: "Από {price}",
    up_to: "Έως {price}",
    until: "έως {date}",
    gift_card: "Δωροκάρτα",
    gift_added: "Προστέθηκε στον λογαριασμό σας",
    gift_cards: "Δείτε τις δωροκάρτες μου",
    in_cart: "Στο καλάθι σας",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Επιβεβαίωση πληρωμής",
      payment_success: "Η πληρωμή ολοκληρώθηκε.",
      buy_title: "Αγορά",
      pay_by_giftcards: "Η πληρωμή της παραγγελίας σας έγινε με δωροκάρτα.",
      free_order: "Η παραγγελία σας είναι δωρεάν.",
      pay_by_cod: "Η παραγγελία σας προστέθηκε ως αντικαταβολή.",
      pay_by_dir:
        "Η παραγγελία σας προστέθηκε με επιτυχία. Τώρα μπορείτε να πληρώσετε με απευθείας μεταφορά χρημάτων και στη συνέχεια να ανεβάσετε την απόδειξη πληρωμής στη σελίδα παραγγελίας.",
      pay_title: "Πληρωμή",
      qr_code_payment: "Δημιουργήθηκε διεύθυνση κωδικού QR πληρωμής.",
      connecting_to_online_gateway: "Σύνδεση με την ηλεκτρονική πύλη πληρωμής.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Έμεινε στην αρχή",
    title_between_start_end: "Έμεινε ως το τέλος",
    title_after_end: "Πεπερασμένος",
    title_no_start_end: "Χωρίς χρονικό διάστημα!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Μπορείτε να λάβετε ένα δώρο ανά παραγγελία.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Επιλογή κουπονιού",
    coupon_code: "Κωδικός κουπονιού",
    add_coupon: "Προσθήκη κουπονιού",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Η φόρμα αβοκάντο δεν είναι ενεργοποιημένη!",
    last_update: "Τελευταία ενημέρωση:",
    step1:
      "1. Εισαγάγετε το όνομα και τα στοιχεία του προϊόντος που θέλετε να παραγγείλετε και κάντε κλικ στο κουμπί Προσθήκη.",
    title_plc: "Εισαγάγετε το όνομα του προϊόντος.",
    description_plc: "Έχετε περισσότερες περιγραφές προϊόντων;",
    link_plc: "Έχετε σύνδεσμο για το προϊόν;",
    image: "Εικόνα προϊόντος",
    image_msg: "Μπορείτε να στείλετε την εικόνα του προϊόντος εάν χρειάζεται.",
    add_item: "Πρόσθεσε είδος",
    items_list: "Λίστα ζητούμενων προϊόντων",
    currency_msg: "Πρέπει να πληρώσετε το ποσό αυτής της παραγγελίας με αυτό το νόμισμα.",
    step2:
      "2. Αφού προσθέσετε όλα τα επιθυμητά είδη, κάντε κλικ στο κουμπί αίτημα ελέγχου παραγγελίας. Σε αυτό το στάδιο, θα ελέγξουμε την παραγγελία και θα σας ενημερώσουμε για την τιμή. Κάνοντας κλικ σε αυτόν τον σύνδεσμο, θα μπορείτε να δείτε τον σύνδεσμο τιμής και πληρωμής.",
    order_action: "Εγγραφή παραγγελίας",
    show_all: "Προβολή όλων",
    show_accepted: "Εμφάνιση επιβεβαιωμένων αντικειμένων",
    last_orders: "Λίστα με τις πρόσφατες παραγγελίες σας",
    pending_status: "Υπό εξέταση",
    check_now: "Έλεγχος παραγγελίας",
    add_new_order: "Κάντε νέα παραγγελία",
    pay_online: "Πληρώστε διαδικτυακά",
    pricing_not_completed_message:
      "Η παραγγελία σας εξετάζεται. Η παραγγελία σας θα ελεγχθεί και θα τιμολογηθεί σύντομα και θα μπορείτε να πληρώσετε την παραγγελία.",

    select_address_message:
      "Εισαγάγετε τη διεύθυνσή σας και, στη συνέχεια, μπορείτε να υποβάλετε την παραγγελία.",

    delete_item_dialog: {
      title: "Αφαιρέστε το προϊόν από το καλάθι αγορών",
      message: "Θέλετε να διαγράψετε αυτό το προϊόν από το καλάθι;",
      action: "Ναι, διαγραφή",
    },

    notifications: {
      order_success: "Η παραγγελία σας πραγματοποιήθηκε με επιτυχία.",
      delete_success: "Το στοιχείο διαγράφηκε.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Δημιουργία παραγγελίας",
    message:
      "Δημιουργήστε τη λίστα με τα προϊόντα που θέλετε να αγοράσετε σαρώνοντας τον κωδικό προϊόντος.",

    currency_msg: "Το νόμισμα με το οποίο θέλετε να πληρώσετε.",
    order_action: "Πληρωμή",
    add_new_order: "Νέα παραγγελία",
    continue_order: "Συνεχίστε την παραγγελία",

    delete_item_dialog: {
      title: "Αφαιρέστε το προϊόν από το καλάθι αγορών",
      message: "Θέλετε να διαγράψετε αυτό το προϊόν από το καλάθι;",
      action: "Ναι, διαγραφή",
    },
    notifications: {
      order_success: "Η παραγγελία σας πραγματοποιήθηκε με επιτυχία.",
      delete_success: "Το στοιχείο διαγράφηκε.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Ανεβάστε εικόνα της απόδειξης πληρωμής.",
    upload_payment_receipt_done:
      "✔ Έχετε ήδη ανεβάσει την εικόνα απόδειξης, περιμένετε την έγκρισή μας. Εάν πρέπει να αλλάξετε, μπορείτε να αντικαταστήσετε την προηγούμενη εικόνα με μια νέα.",
    public_form_title: "Πληροφορίες λογαριασμού για μεταφορά χρημάτων",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Λίστα υποχρεώσεων",
      message: "Καθορίστε τους τίτλους της εργασίας που θέλετε να κάνετε και ενημερώστε τον αγοραστή πόσο έχει προχωρήσει.",
    },
    booking: {
      title: "Κράτηση / Κράτηση",
      message: "Αυτή η παραγγελία θα διεκπεραιωθεί σε καθορισμένο χρόνο, ο πελάτης έχει επιλέξει την επιθυμητή περίοδο, εάν θέλετε να κάνετε αλλαγές στην επιλεγμένη περίοδο, ενημερώστε τον πελάτη.",

      selected_checkin: "Επιλεγμένη άφιξη από τον πελάτη",
      selected_checkout: "Επιλεγμένη αναχώρηση από τον πελάτη",
      change_days_question:
        "Χρειάζεται να αλλάξετε κατά τη διάρκεια των επιλεγμένων ημερών από τον πελάτη;",
      show_calendar: "Εμφάνιση Ημερολογίου Παραγγελιών",
    },
    pricing: {
      title: "Τιμολόγηση",
      message: "Πόσο χρεώνετε για αυτήν την υπηρεσία;",
    },
    subscription: {
      title: "Συνδρομή",
      message:
        "Μπορείτε να επιλέξετε την περίοδο συνδρομής αγοράζοντας αυτήν την υπηρεσία σε καθημερινή βάση. Ενημερώστε τον αγοραστή εάν θέλετε να αλλάξετε τις προεπιλεγμένες τιμές που έχετε ήδη εισαγάγει.",
      duration: "Περίοδος συνδρομής",
    },
    charge: {
      title: "Χρέωση",
      message:
        "Έχετε καθορίσει μια χρέωση για αυτό το στοιχείο. Μπορείτε να αλλάξετε το ποσό χρέωσης για το προϊόν που αγόρασε ο πελάτης.",
      charge: "Χρέωση",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Αναμονή για έλεγχο πρόσβασης...",
    no_access_message:
      "Δυστυχώς δεν έχετε πρόσβαση στο κατάστημά μας.<br/> Παρακαλώ επικοινωνήστε μαζί μας.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Παραγγελία κοινής χρήσης",
    title: "Μοιραστείτε αυτήν την παραγγελία με άλλους.",
    message:
      "Είναι ένας ασφαλής σύνδεσμος, μοιραστείτε τον μόνο με όσους γνωρίζετε. Όλοι με αυτόν τον σύνδεσμο μπορούν να αντιγράψουν την παραγγελία σας και να δουν την επιλεγμένη διεύθυνση. Θα περιέχει πληροφορίες για το τρέχον καλάθι σας.",
    valid_period: "Αυτός ο σύνδεσμος θα λήξει μετά από 48 ώρες.",
    import_order_action: "Παραγγελία εισαγωγής",
    retrieve_dialog_title: "Ανάκτηση εξωτερικής παραγγελίας",
    address_included: "Κοινή χρήση ειδών καλαθιού + Διεύθυνση",
    address_excluded: "Μοιραστείτε μόνο είδη καλαθιού",
    shared_cart_title: "Το κοινόχρηστο καλάθι σας",
    shared_cart_help: "Δείτε αυτά τα προϊόντα και προσθέστε τα στο καλάθι σας όταν είστε έτοιμοι.",
    shared_cart_quantity: "Ποσότητα: {count}",
    shared_cart_action: "Προσθήκη στο καλάθι μου",
    shared_cart_added: "Τα είδη προστέθηκαν στο καλάθι σας",
    shared_cart_add_failed: "Δεν ήταν δυνατή η προσθήκη των ειδών. Δοκιμάστε ξανά.",
    shared_cart_unavailable: "Αυτός ο σύνδεσμος καλαθιού δεν είναι διαθέσιμος. Ζητήστε από το κατάστημα να σας στείλει νέο σύνδεσμο.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Τιμές",
    inventory: "Καταγραφή εμπορευμάτων",
    discount: "Εκπτωση",
  },

  rating: {
    product_rating_message:
      "Αυτό το προϊόν έχει λάβει βαθμολογία {rate} από 5 αστέρια και βαθμολογήθηκε από {rate_count} άτομα.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Εξερευνώ!",
      same_tags_subtitle: "Βρείτε περισσότερα αξιόλογα σχετικά αντικείμενα.",
      same_category_subtitle: "Βρείτε περισσότερα αξιόλογα αντικείμενα σε αυτήν την κατηγορία.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Παραγγείλετε {product} μαζί με",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Προβολή καταστήματος του {vendor}",
  },

  login: {
    welcome: "Καλώς ήρθατε",
  },


};
