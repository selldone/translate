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
    buy_in_store: "Buy in store",
    buy_handoff: "Continue to the store to complete your purchase.",
    open_image: "Open product image",
    select_media: "Select media {number}",
    previous_media: "Previous media",
    next_media: "Next media",
    price_unavailable: "Price unavailable",
    price_unavailable_help: "The price for this selection is unavailable. Open the store to check the current price.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Very poor", "Poor", "Normal", "Good", "Excellent"],

  /** @see SFooterSection **/
  footer: {
    map: "Map",
    email: "Email",
    phone: "Phone",
    address: "Address",

    copyright:
      "The use of content only for non-commercial purposes and with reference to the source (link with {shop_title}). All rights reserved to {shop_title}.",
    powered_by: "Powered by",
    privacy: "Privacy policy",
    term_of_use: "Terms of use",
    shop_app_setting: "Shop setting & GDPR",

    dialog_setting: {
      title: "Shop Applications Setting",
      app_list: "List of applications",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Sold out",
    review_unit: "review",
    not_original: "Not original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filter",
    native: {
      title: "Application Login",
      message:
        "This app requires access to your store account information. This includes access to name, contact number, address, email, order history, ordering and posting comments on this store.",
      message_bold:
        "Be sure to use the official store app to enter this store.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sort by",
    title_small: "Sort by..",
    nothing: "Nothing",
    most_views: "Most Views",
    most_likes: "Most Popular",
    most_recent: "Newest",
    most_sell: "Bestselling",
    cheapest: "Cheapest",
    most_expensive: "Most Expensive",
    only_available: "Available",
    view_mode: {
      normal: "Normal",
      grid: "Grid",
      list: "List",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Fake",
    action: "Auction",
    compare_limit: "10 items limit",
    compare_add: "Add to Compare",
    compare_be_in_list: "In compare list",

    type: "Type",
    brand: "Brand",
    category: "Category",
    discount: "Discount",
    track_price: "Track price",
    waiting_for_auction: "Waiting for the auction?",
    inform_auction: "Tell me about auction",
    return_in_days: "{days} Days Return Warranty",
    support24h7: "Support 24 hours 7 days",
    support_normal: "Working hours support",
    original_guarantee: "Original guarantee",
    cod_payment: "Cash on delivery support",

    pros: "Pros",
    cons: "Cons",

    external_link: "Read More",
    notifications: {
      congratulation: "Congratulations",
      waiting_list_add_success:
        "We will notify you when this product is auctioned.",
      waiting_list_delete_success: "You exited from the auction waiting list.",
    },

    offer_message: "Buy {min_quantity} Get {percent}% off for these items",
    up_to: "Up to {per_order}x per order",
    get_free: "GET FREE",
    get_off: "GET {percent}% OFF",
    select_a_vendor_message: "Please select a vendor.",
    product_description_header: "Introducing {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Billed quantity · {count} {unit}",
    estimated_total: "Estimated total",
    enter_area: "Enter width and length",
    enter_volume: "Enter width, length and height",
    check_dimensions: "Check the marked dimensions",
    minimum_size: "Billing minimum · {count} {unit}",
    invalid_dimension: "Enter {range} {unit}",
    min_dimension: "At least {min} {unit}",
    max_dimension: "At most {max} {unit}",
    size_unavailable: "This size is outside the available quantity. Check the dimensions.",
    update_size: "Update size in cart",
    waiting_for_availability: "Waiting for availability",
    inform_me_when_available: "Waiting for this?",
    pay_buy: "Pay & Buy",
    quantity: "Count",
    quantity_in_basket: "Items in cart",
    count_unit: "x",
    remove: "Remove",
    add_to_basket: "Add to cart",
    buy: "Buy",
    subscribe_now: "Subscribe Now",
    unsubscribe: "Unsubscribe",
    select_a_subscription_plan: "Select a plan first!",
    manage_subscriptions: "Manage subscriptions",
    notifications: {
      inform_add_success: "We'll let you know when it's available.",
      inform_remove_success: "You have been removed from the waiting list.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "Not available in this location!",
    zip_pin_placeholder: "Select ZIP/PIN Code...",
    sales_location: "Where are you buying from?",
    sales_location_country: "Country",
    sales_location_state: "State or region",
    sales_location_postal: "ZIP or postal code",
    sales_location_use: "Use this location",
    sales_location_saved: "Location selected",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Description",
    spec: "Spec",
    comments: "Reviews",
    price: "Price",
    rate: "Rate",
    comment: "Comment",
    warranty: "Warranty",
    return_policy: "Return Policy",
    guide: "Guide",
    shipping: "Shipping",
    related_products_title: "You might also enjoy",
    related_categories_title: "Discover in collections",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Orders History",
      profile: "My Profile",
      favorites: "Favorite Items",
      gift_cards: "Gift Cards",
      return_requests: "Returned Orders",
      basket: "Shopping Cart",
    },
    user_menu: {
      my_shops: "My Stores",
      go_to_admin: "Manage {shop_name}",
      exit_from: "Logout {shop_name}",
      logout_failed: "Couldn’t log out. Please try again.",
      chips: "{chips} Chips",
    },
    login_to_shop: "Login to Store",
    login_to_shop_short: "login",
    item_in_basket_message: "{count} This item is in your cart.",
    search_title: "Search in store {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Cart",
    basket_is_empty: "Your cart is empty.",
    total_price: "Total",
    view_basket: "Your Cart",
    more: "More ...",
    accept_and_pay: "Checkout",
    items: "Item(s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rejected",
    table: {
      code: "Order Code",
      reserved: "Date",
      delivery_state: "Delivery status",
      price: "Total price",
      status: "Payment Status",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Order Code",
      items: "Items",
      reserved: "Date",
      delivery_state: "Latest status",
      price: "Total price",
      status: "Payment Status",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Gift Card",
      comments: "Comments",
      favorites: "Favorites",
      return_requests: "Returns",
      addresses: "Addresses",
      profile: "profile",
      orders: "Orders",
      wallets: "Wallets",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "My Wallets",
    subtitle: "If eligible and a cashback program is active, a portion of your order will be credited to your wallet. You can use these funds on your next purchase."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'My wallet balance',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Order",

    hero: {
      placed: "Placed {date}",
      items: "{count} item | {count} items",
      track: "Track package",
      cancel_countdown: "Time left before this order is canceled:",
      pay: { title: "Complete your payment", lead: "Your order is saved. Pay now and we will send it to the seller." },
      review: { title: "Order received", lead: "The seller is reviewing your order and will confirm it shortly." },
      confirmed: { title: "Order confirmed", lead: "The seller confirmed your order and will start preparing it." },
      preparing: { title: "Your order is being prepared", lead: "The seller is getting your order ready." },
      sent: { title: "On its way to you", lead: "Your order has been shipped. Follow it with the tracking details below." },
      pickup: { title: "Ready for pickup", lead: "Your order is waiting for you at the pickup point." },
      pickup_action: "Pickup details",
      delivered: {
        title: "Delivered",
        lead: "Your order is complete. Thank you for your purchase.",
        lead_dated: "Your order was delivered on {date}.",
        lead_return: "Eligible items can be returned until {date}.",
      },
      cancelled: { title: "Order canceled", lead: "This order was canceled." },
    },

    credit_notes: {
      title: "Credit notes",
      invoice: "Original invoice",
      issued: "Issued {date}",
      full: "Full refund",
      partial: "Partial refund",
      preview: "View PDF",
      preview_named: "View PDF for credit note {number}",
      download: "Download PDF",
      download_named: "Download PDF for credit note {number}",
      unavailable: "Credit notes could not be loaded.",
      denied: "Credit notes are unavailable with this order access.",
      pdf_unavailable: "This PDF could not be opened. Try again.",
      retry: "Retry",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Payment",
      payment_waiting: "Waiting for payment",
      payment_completed: "Paid",
      table: {
        title: "Title",
        amount: "Amount",
        description: "Description",
      },
      total_payment: "Amount paid",
      discount: "Discount",
      discount_code: "Discount Code",
      delivery_fee: "Shipping Cost",
      delivery_fee_after: "No delivery paid",

      total_price: "Total Items Price",
      total_items_discount: "Items Discount",
      total_price_after_offers: "Total after applying offers",
      total_order_price_before_tax: "Pre-tax Total Price",

      buyer_payment: "Customer's Paid Amount",

      payment_is_in_require_capture_message:
        "We have received your payment, but it has not been captured yet.",
      settle_the_earlier_bill_first: "Settle the earlier bill first!",
      total: "Total",
      invoice_pdf: "Download invoice (PDF)",
      details: "Payment details",
      subscribed: "Subscription active",
      unsubscribed: "Subscription canceled",
      not_paid_yet: "Not paid yet",
      cash_review_pending: "Cash payment under review",
      by_subscription: "By subscription",
      portal: "Manage subscription",
      portal_note: "Billing history, current plans, and saved payment methods.",
    },
    billing: {
      title: "Billing details",
      tax_id: "Tax ID",
    },
    chat: {
      empty: "Questions about this order? Message the seller here.",
      placeholder: "Write a message to the seller",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Customer did not attend",
      your_timezone: "Your time zone",
      provider_time: "Provider time",
      add_to_calendar: "Add to calendar",
      appointment_reminder: "Email me one hour before the appointment",
      title: "Service progress",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Return requests",
    },
    files: {
      scan_note: "Scan downloaded files with your antivirus before you open them.",
      count: "{count} file | {count} files",
      contact: "Contact the store",
      paused: "Downloads are paused.",
      paused_until: "Downloads are paused until {date}.",
      paused_note: "Your file is safe and your order stays in your account. Contact the store.",
      paused_until_note: "The store’s downloads are used up for now. Your file is safe and your order stays in your account. Contact the store if you need it sooner.",
      paused_list_note: "Contact the store if you need a file sooner.",
      gone: "This file is no longer available.",
      gone_note: "Contact the store. Your order and its receipt stay in your account.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Order withdrawal",
      withdrawn: "This order has been withdrawn.",
      until: "You can withdraw this order until {date}.",
      expired: "The withdrawal period for this order has expired.",
      expired_on: "The withdrawal period for this order ended on {date}.",
      no_auto_refund:
        "Automatic refund is not supported for this payment method. Please contact the seller.",
      action: "Withdraw order",
      confirm_title: "Confirm order withdrawal",
      confirm_message:
        "This action requests a full automatic refund for the paid amount. If the order has not been sent, it will be canceled automatically.",
      confirm_check:
        "I confirm that I want to withdraw this order and request a full refund.",
      confirm_action: "Confirm withdrawal",
      submitted: "Order withdrawal has been submitted.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Delivery",
      subtitle: "Buyer information",
      confirm_received_action: "Confirm receipt",
      confirm_received_info:
        "Confirm receipt to complete the order. After that you can request a return if you need one.",
      confirm_title: "Got your order?",
      confirm_pickup_title: "Picked up your order?",
      confirm_auto: "Otherwise it completes automatically {when}.",
      Recipient: "Recipient",
      bill: "Invoice",
      name: "Name",
      tel: "Phone",
      email: "Email",
      country: "Country",
      state: "State",
      city: "City",
      address: "Address",
      building_no: "Building number",
      unit_no: "Unit number",
      postal_code: "Postcode",
      description: "Description",
      order_delivered: "The order has been delivered.",
      delivery_time: "Delivery Time",
      tracking_code: "Tracking code",
      tracking_url: "Tracking Url",
      copy: "Copy",
      copied: "Copied",
      track_carrier: "Track on carrier site",
      delivered_on: "Delivered {date}.",
      picked_up_on: "Picked up {date}.",
      cancelled_before_ship:
        "This order was canceled before it shipped. Nothing will be delivered.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Shipment updates",
        pickup_title: "Pickup updates",
        carrier: "Shipped with",
        service: "Shipping service",
        courier: "Store courier",
        store: "Store delivery",
        call_courier: "Call courier",
        waiting: "Tracking updates appear here once the order ships.",
        waiting_pickup:
          "You will see here when your order is ready for pickup.",
        placed: "Order placed",
        scheduled: "Carrier pickup scheduled",
        sent_service: "Handed to {carrier}",
        sent_courier: "Handed to the courier",
        sent_store: "Shipped by {seller}",
        ready: "Ready for pickup",
        ready_note: "Your order is waiting for you at the pickup point.",
        transit: "In transit",
        transit_service:
          "{carrier} is carrying your package. New carrier scans appear here.",
        transit_courier: "{carrier} is on the way with your order.",
        transit_store:
          "{seller} delivers this order itself. This method has no live tracking.",
        scan: "Carrier update",
        cod_paid: "Payment collected on delivery",
        delivered: "Delivered",
        delivered_note: "Handed to the recipient",
        picked_up: "Picked up",
        picked_up_note: "Collected at the pickup point",
        returned: "Returned to the seller",
        returned_note: "The package was sent back and did not reach you.",
        canceled: "Shipment canceled",
        canceled_note: "The seller or the carrier canceled this shipment.",
        next_delivery: "Delivery",
        next_pickup: "Pickup",
      },

      notifications: {
        confirm_delivery: "Your order is confirmed.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Guarantee of originality of goods",
      return: "Return",
      return_item: "Return item",
      customized: "Customized",
      waiting_confirm: "Waiting for the seller to confirm this item",
      returnable_until: "Returnable until {date}",
      return_requested: "Return requested",
      view_request: "View request",
      table: {
        product: "Product Name",
        count: "Count",
        unit_price: "Unit price",
        total_price: "Total Price",
        discount: "Discount",
        final_price: "Final Price",
        returned: "Returned",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Return",
    count_input: "Number of returned items",
    count_input_message: "How many items do you return?",
    reason_input: "Reason for return",
    reason_input_message: "Select the reason for returning this item.",
    note_input: "Description",
    note_input_hint: "Describe the reason for the return ..",
    note_input_message:
      "Describe the reason for returning this item if needed.",
    media_message:
      "You can upload image, audio or video of the product here to get better support for product status information. Selecting the file will automatically send and confirm. ",
    video: "Video",
    voice: "Voice",
    add_action: "Send return request",
    notifications: "Your return request has been successfully registered.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Order",
    info: {
      title: "Purchased Virtual Product",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "My Personal Information",
    name: "Name",
    email: "Email",
    tel: "Tel",
    identity: "Identification",
    success_kyc: "Verified KYC",
    no_kyc: "No KYC",
    club: "User Level",
    subscription: "News subscription",
    leave_shop: "Leave this store and remove all customers level",
    leave_shop_action: "Leave shop",
    edit_personal_info: "Edit personal info",
    leave_dialog: {
      title: "Leave shop",
      message:
        "Unsubscribing to this store will not delete your order information and records.",
      action: "Leave",
    },
    notifications: {
      leave_success: "Leave shop",
    },
    club_table: {
      discount: "Discount",
      limit: "Limit",
      currency: "Currency",
      free_shipping: "Free Shipping",
    },

    my_profile: {
      title: "My Profile",
      subtitle: "This is my customer profile information for the store.",
      edit_action: "Edit Profile"
    },
    subscribe_status: {
      subscribed: "I’m subscribed to receive the latest news and promotions via email.",
      unsubscribed: "I’m not subscribed to receive any news or promotions via email."
    },
    my_club: {
      subtitle: "My club level and its benefits."
    },
    kyc: {
      subtitle: "This is my global identification information."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Reservation deposit",
    deposit_preview: {
      now: "Deposit now",
      confirms: "Seller confirms",
      manual: "No automatic charge",
      later: "Pay after confirmation",
      note: "Your deposit counts toward the total. Pay the balance from your order page.",
      refunds: "Deposit refunds",
      rate: "{percent}% of your deposit",
      kept: "Seller keeps",
    },
    service_balance: "Balance after seller confirmation",
    service_cancel_refund: "Refund if you cancel",
    service_no_show_refund: "Refund if you don’t show up",
    service_other_refund: "All other payments are refunded in full.",
    service_deposit_separate: "Place a separate order for services that require a deposit.",
    vendor_service_contact_notice: "Vendors handling this order can see your email and any name or phone number you enter.",
    order_summary: "Order summary",
    bill_unavailable: "We couldn’t calculate your total.",
    retry_bill: "Try again",
    title: "Shopping Cart",
    total_price: "Total amount",
    shipping: "Shipping cost",
    free_shipping: "Free Shipping",
    shipping_not_pay: "Not included",
    total_discount: "Total discount",
    customer_club: "Customer Club Member",
    customer_club_discount: "Member Discount",
    final_price: "Final Payment",
    lead_time: "Preparation time",
    lead_time_unit: "hour",
    receive_time: "Preferred delivery time",
    select_time: "Select Delivery Time",
    no_select_time: "As soon as possible",
    transportation_type: "Shipping type",
    days_input: "Delivery days",
    days_input_label: "Days",
    days_input_no_data: "Select at least one day",
    time_input: "Delivery time",
    time_input_label: "Delivery at",
    time_input_label_no_data: "Select at least one time interval",
    support_cod: "Cash on Delivery",
    not_support_cod: "Unable to pay locally!",
    final_confirm_action: "Final order confirmation",
    pay_and_complete_action: "Pay Now",
    pre_confirm_service: "Submit request",
    cross_selling_discount: "Collection discount",

    errors: {
      no_address: "Select the address you want your order to be shipped to.",
      no_phone: "Enter a contact number to coordinate the receipt of goods.",
      select_billing_country: "Select your billing country",
      select_billing_state: "Select your tax region",
    },
    same_billing_address: "Use delivery address",
    invoice_recipient: "Invoice recipient",
    same_billing_address_desc:
      "The billing address is the same as the shipping address.",
    custom_billing_info: "Different billing address",
    custom_billing_info_desc:
      "You can enter your TAX number and set a different address for billing.",
    basket_empty: "Basket is empty",
    browse_products: "Continue shopping",
    extra_shipping_count: "You will receive {count} packages.",
    select_location_error:
      "Find the place of receipt of the shipment on the map and click on the indicator in the middle of the map to determine the exact address of the recipient.",

    billing_business_desc: "It's a business account with a TAX number.",
    billing_personal_desc: "It's a personal account.",
    business_vat: {
      enter_details: "Enter billing details",
      street_address: "Street address",
      number_hint: "For EU VAT verification, include the country prefix.",
      verification_details:
        "Verifying sends your VAT number and business details to the EU VAT Information Exchange System (VIES).",
      verify: "Verify VAT number",
      complete_details: "Enter your registered business name and full billing address to verify.",
      verified: "VAT number and business details verified. Standard tax rules apply to this order.",
      reverse_charge: "VAT verified. Reverse charge applies to eligible items in this order.",
      invalid: "The VAT number could not be validated. Check the number and country. Standard tax rules apply.",
      unavailable: "VAT verification is temporarily unavailable. Standard tax rules apply.",
      identity_unconfirmed: "VIES could not confirm these business details. Check your registered name and address. Standard tax rules apply.",
      not_eligible: "This order does not qualify for EU VAT verification. Standard tax rules apply.",
      save_failed: "Your billing changes could not be saved.",
      retry_save: "Retry saving",
    },
    removed_items: {
      title: "Not included in this order",
      hint: "You can still buy the rest of your cart. If your location or address is wrong, correct it and the item comes back.",
    },

    no_billing_title: "Skip billing details",
    no_billing_desc: "Leave billing address empty.",

    can_pay_cod_message:"You can pay for this order in cash upon delivery.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Hour",
    count_input: "Count",
    edit_add_ons: "Edit add-ons",

    price_changed: "Price has changed. new price:",
    offer: "Get {count}x item by {percent}% off",
    offer_free: "Get {count}x free",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "My Addresses",
    subtitle:"View your saved addresses here, and easily add a new one.",
    new_action: "New Address",
    receiver: "Recipient",
    address: "Address",
    building_no: "license plate",
    building_unit: "unit",
    postcode: "Postcode",
    tel: "Tel",
    description: "Note",

    map: {
      title: "My Addresses",
      confirm: "Address registration",
      address_type: "Address",
      receptor_type: "Recipient",
    },
    add_dialog: {
      title: "New Address Name",
      message: "Enter a title for a new address.",
      address_name_input: "Address (required)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Return requests",
    subtitle:"View your return requests here. For items with a return policy, you can submit a return request on the order page.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Wishlist",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "My Comments",
    first_post: "First post",
    last_edit: "Last edit",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "My Gift Cards",
    add_action: "Add card",
    add_card_dialog: {
      title: "Add Gift Card",
      message:
        "Enter the card number and security code. A gift card will be added to your account.",
      card_number_input: "Card number",
      info: "Please note that when purchasing from the store, you will have the option to pay using gift cards. If you choose this payment method, the amount will be deducted from your recharge balance, directly affecting your order's total.",
      add_action: "Card Registration",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Compare Products",
    action_button: "Compare",

    /** {@see SComparisonList} **/
    list: {
      no_data: "No products were added to the comparison list.",
      price: "Price",
      type: "Type",
      brand: "Brand",
      warranty: "Warranty",
      variants_comparison: "Compare product variants",
      spec: "Technical Specifications",
      pros: "Pros",
      cons: "Cons",
      user_review: "User comments",
      rating: "Rating",
      rating_count: "Number of reviews",
      info: "You can share this product comparison table with your friends by sending the following link. Additionally, you can access it later by saving the link.",
      copy_action: "Copy Comparison Link",
      check_list: ["Yes", "Has"],
      cross_list: ["No", "Hasn't"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Only originals",
    only_has_discount: "Only discounted",
    price_range: "Price Range",
    brands: "Brand",
    main_shop_page: "Store main page",
    home: "Home",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Dear {user}, You have purchased this product. What do you think about this product?",
    notification: {
      title: "Congratulation",
      message: "Your comment has been recorded.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "New Blog",
    popular: "Popular",
    topics: "Topics",
    suggestions: "Suggestions",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "About us",
    terms: "Terms of use",
    privacy: "Privacy policy",
    contact_us: "Contact us",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Contact us",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    notifications: {
      success: "Your message has been sent.",
    },
    submitted_title: "Thank You for Reaching Out to Us!",
    submitted_message:
      "We appreciate your time in contacting us. Your message has been received and our team is currently reviewing it. We will respond as soon as possible, and we thank you for your patience during this time. Your interest and feedback are important to us, and we are committed to providing you with the best possible support.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chat with us",
    close: "Close chat",
    write: "Write a message",
    photo: "Add a photo",
    photo_sign_in: "Sign in to add a photo",
    photo_invalid: "Choose a PNG, JPEG or WebP photo up to 5 MB.",
    photo_label: "Photo",
    remove_photo: "Remove photo",
    emoji: "Emoji",
    hello: "Hi {name},",
    hello_guest: "Hi there,",
    help: "how can we help?",
    open: "Open now",
    open_until: "Open now, until {time}",
    closed: "Closed now",
    closed_until: "Closed, opens {time}",
    back_at: "Back {time}",
    day_time: "{day} at {time}",
    answer_minutes: "Usually answers within a few minutes",
    answer_hours: "Usually answers within an hour | Usually answers within {count} hours",
    answer_days: "Usually answers within a day | Usually answers within {count} days",
    answer_morning: "We answer in the morning",
    answer_open: "We answer when we open again",
    team: "{names} answers here | {names} answer here",
    answered: "{name} answered you",
    typing: "Typing…",
    from: "{name} from {shop}",
    about: "About {name}",
    this_product: "This product",
    order: "Order {code}",
    quick: "Quick answers",
    conversations: "Your conversations",
    sign_in: "Sign in",
    sign_in_help: "See your conversations and orders",
    fresh: "New conversation",
    start: "Start a new conversation",
    end: "End conversation",
    ended: "Conversation ended {day}",
    rate: "How did we do?",
    rate_help: "{name} and the team see your rating.",
    rate_help_team: "Our team sees your rating.",
    thanks: "Thank you!",
    rate_1: "Bad",
    rate_2: "Poor",
    rate_3: "Okay",
    rate_4: "Good",
    rate_5: "Great",
    where: "Where should we answer?",
    where_help: "Our answer comes here and by email.",
    name: "Your name",
    send_message: "Send message",
    sent_title: "Message sent",
    away: "We are closed now. Our answer also comes by email.",
    away_until: "We are closed now and open {time}. Our answer also comes by email.",
    sent: "Sent",
    not_sent: "Not sent",
    retry: "Try again",
    copy_code: "Copy code",
    off: "off",
    use_in_cart: "Use in cart",
    used: "Used in your cart",
    cart_empty: "Add an item to your cart first, then use this code.",
    from_price: "From {price}",
    up_to: "Up to {price}",
    until: "until {date}",
    gift_card: "Gift card",
    gift_added: "Added to your account",
    gift_cards: "See my gift cards",
    in_cart: "In your cart",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Payment Confirmation",
      payment_success: "Payment completed.",
      buy_title: "Buy",
      pay_by_giftcards: "Your order was paid with a gift card.",
      free_order: "Your order is free.",
      pay_by_cod: "Your order has been added as cash on delivery.",
      pay_by_dir:
        "Your order has been added successfully. Now you can pay by direct money transfer and then upload the payment receipt on the order page.",
      pay_title: "Payment",
      qr_code_payment: "Payment QR code address created.",
      connecting_to_online_gateway: "Connecting to the online payment gateway.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Remained to the begin",
    title_between_start_end: "Remained to the end",
    title_after_end: "Finished",
    title_no_start_end: "Without time period!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "You can receive one gift per order.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Choose coupon",
    coupon_code: "Coupon code",
    add_coupon: "Add coupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "The avocado form is not enabled!",
    last_update: "Last update",
    step1:
      "1. Enter the name and details of the product you want to order and click the Add button.",
    title_plc: "Enter the name of the product.",
    description_plc: "Do you have more product descriptions?",
    link_plc: "Do you have a link to the product?",
    image: "Product Image",
    image_msg: "You can send the product image if needed.",
    add_item: "Add item",
    items_list: "List of requested products",
    currency_msg: "You can pay the amount of this order with this currency.",
    step2:
      "2. After adding all the desired items, click on the order review request button. At this stage, we will review the order and let you know about the price. By clicking on this link, you will be able to see the price and payment link.",
    order_action: "Order registration",
    show_all: "Show All",
    show_accepted: "Show Confirmed Items",
    last_orders: "List of your recent orders",
    pending_status: "under review",
    check_now: "Check order",
    add_new_order: "Make New Order",
    pay_online: "Pay online",
    pricing_not_completed_message:
      "Your order is being reviewed. Your order will be reviewed and priced soon and you will be able to pay the order.",

    select_address_message:
      "Please enter your address, and then you can submit the order.",

    delete_item_dialog: {
      title: "Remove item from the shopping cart",
      message: "Do you want to delete this item from the cart?",
      action: "Yes, delete",
    },

    notifications: {
      order_success: "Your order was successfully placed.",
      delete_success: "Item deleted.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Order creation",
    message:
      "Create the list of products you want to buy by scanning the product code.",

    currency_msg: "The currency you want to pay with.",
    order_action: "Payment",
    add_new_order: "New order",
    continue_order: "Continue order",

    delete_item_dialog: {
      title: "Remove item from the shopping cart",
      message: "Do you want to delete this item from the cart?",
      action: "Yes, delete",
    },
    notifications: {
      order_success: "Your order was successfully placed.",
      delete_success: "Item deleted.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Upload image of the payment receipt.",
    upload_payment_receipt_done:
      "✔ You have already uploaded the receipt image, wait for our approval. If you need to change, you can replace the previous image with a new one.",
    public_form_title: "Account information for money transfer",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "To-do list",
      message: "The list of tasks included in the ordered service package.",
    },
    booking: {
      title: "Booking / Reservation",
      message: "The date range for receiving this order was selected by me.",

      selected_checkin: "Selected check-in by customer",
      selected_checkout: "Selected check-out by customer",
      change_days_question:
        "Do you need to modify the booking duration for the selected days?",
      show_calendar: "Show Calendar of Orders",
    },
    pricing: {
      title: "Pricing",
      message: "How much do you charge for this service?",
    },
    subscription: {
      title: "Subscription",
      message:
        "You can choose the subscription period by purchasing this service on a daily basis. Let the buyer know if you want to change the default values you have already entered.",
      duration: "Subscription period",
    },
    charge: {
      title: "Charge",
      message:
        "You have specified a charge for this item. You can change the charge amount for the item purchased by the customer.",
      charge: "Charge",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Waiting to check access...",
    no_access_message:
      "Unfortunately, you do not have access to our store. <br/>Please contact us.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Share order",
    title: "Share this order with others.",
    message:
      "It's a secure link, only share it with those you know. Everybody with this link can duplicate your order and see the selected address. It will contain information about your current cart.",
    valid_period: "This link will expire after 48 hours.",
    import_order_action: "Import order",
    retrieve_dialog_title: "Retrieve external order",
    address_included: "Share basket items + Address",
    address_excluded: "Share only basket items",
    shared_cart_title: "Your shared cart",
    shared_cart_help: "Review these products and add them to your cart when you're ready.",
    shared_cart_quantity: "Quantity: {count}",
    shared_cart_action: "Add to my cart",
    shared_cart_added: "Items added to your cart",
    shared_cart_add_failed: "The items could not be added. Please try again.",
    shared_cart_unavailable: "This cart link is unavailable. Ask the store to send you a new link.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Prices",
    inventory: "Inventory",
    discount: "Discount",
  },

  rating: {
    product_rating_message:
      "This product has received a rating of {rate} out of 5 stars and rated by {rate_count} people.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Explore!",
      same_tags_subtitle: "Find more remarkable related items.",
      same_category_subtitle: "Find more remarkable items in this category.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Order {product} with",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "View store of {vendor}",
  },

  login: {
    welcome: "Welcome",
  },


};
