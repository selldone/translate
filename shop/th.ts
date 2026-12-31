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
    buy_in_store: "ซื้อที่ร้านค้า",
    buy_handoff: "ไปที่ร้านค้าเพื่อดำเนินการสั่งซื้อให้เสร็จสิ้น",
    open_image: "เปิดรูปภาพสินค้า",
    select_media: "เลือกสื่อ {number}",
    previous_media: "สื่อก่อนหน้า",
    next_media: "สื่อถัดไป",
    price_unavailable: "ไม่มีข้อมูลราคา",
    price_unavailable_help: "ไม่มีข้อมูลราคาสำหรับตัวเลือกนี้ เปิดร้านค้าเพื่อตรวจสอบราคาปัจจุบัน",
  },
  /** @see SShopProductRatingView **/
  surveys: ["แย่มาก", "ยากจน", "ปกติ", "ดี", "ยอดเยี่ยม"],

  /** @see SFooterSection **/
  footer: {
    map: "แผนที่",
    email: "อีเมล",
    phone: "โทรศัพท์",
    address: "ที่อยู่",

    copyright:
      "การใช้เนื้อหาเพื่อจุดประสงค์ที่ไม่ใช่เชิงพาณิชย์และอ้างอิงถึงแหล่งที่มาเท่านั้น (ลิงก์กับ {shop_title}) สงวนลิขสิทธิ์ให้กับ {shop_title}",
    powered_by: "ขับเคลื่อนโดย",
    privacy: "นโยบายความเป็นส่วนตัว",
    term_of_use: "เงื่อนไขการใช้บริการ",
    shop_app_setting: "การตั้งค่าร้านค้า & GDPR",

    dialog_setting: {
      title: "การตั้งค่าแอปพลิเคชันร้านค้า",
      app_list: "รายการสมัคร",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "ขายหมดแล้ว",
    review_unit: "ทบทวน",
    not_original: "ไม่เดิม",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "กรอง",
    native: {
      title: "เข้าสู่ระบบแอปพลิเคชัน",
      message:
        "แอพนี้ต้องการการเข้าถึงข้อมูลบัญชีร้านค้าของคุณ ซึ่งรวมถึงการเข้าถึงชื่อ หมายเลขติดต่อ ที่อยู่ อีเมล ประวัติการสั่งซื้อ การสั่งซื้อและการโพสต์ความคิดเห็นในร้านค้านี้",
      message_bold:
        "อย่าลืมใช้แอปร้านค้าอย่างเป็นทางการเพื่อเข้าสู่ร้านนี้",
    },
  },

  /** @see SortView **/
  sort: {
    title: "เรียงโดย",
    title_small: "เรียงตาม..",
    nothing: "ไม่มีอะไร",
    most_views: "ยอดวิวสูงสุด",
    most_likes: "ที่นิยมมากที่สุด",
    most_recent: "ใหม่ล่าสุด",
    most_sell: "ขายดีที่สุด",
    cheapest: "ถูกที่สุด",
    most_expensive: "แพงที่สุด",
    only_available: "มีอยู่",
    view_mode: {
      normal: "ปกติ",
      grid: "กริด",
      list: "รายการ",
      insta: "มุมมอง Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "ปลอม",
    action: "ประมูล",
    compare_limit: "จำกัด 10 รายการ",
    compare_add: "เพิ่มเพื่อเปรียบเทียบ",
    compare_be_in_list: "ในรายการเปรียบเทียบ",

    type: "พิมพ์",
    brand: "ยี่ห้อ",
    category: "หมวดหมู่",
    discount: "การลดราคา",
    track_price: "ติดตามราคา",
    waiting_for_auction: "รอการประมูล?",
    inform_auction: "บอกเกี่ยวกับการประมูล",
    return_in_days: "{days} วันคืนการรับประกัน",
    support24h7: "รองรับ 24 ชม. 7 วัน",
    support_normal: "รองรับชั่วโมงการทำงาน",
    original_guarantee: "รับประกันของแท้",
    cod_payment: "บริการเก็บเงินปลายทาง",

    pros: "ข้อดี",
    cons: "ข้อเสีย",

    external_link: "อ่านเพิ่มเติม",
    notifications: {
      congratulation: "ยินดีด้วย",
      waiting_list_add_success:
        "เราจะแจ้งให้คุณทราบเมื่อมีการประมูลสินค้าชิ้นนี้",
      waiting_list_delete_success: "คุณออกจากรายการรอการประมูล",
    },

    offer_message: "ซื้อ {min_quantity} รับส่วนลด {percent}% สำหรับสินค้าเหล่านี้",
    up_to: "สูงสุด {per_order}x ต่อคำสั่งซื้อ",
    get_free: "รับฟรี",
    get_off: "รับส่วนลด {percent}%",
    select_a_vendor_message: "กรุณาเลือกผู้ขาย",
    product_description_header: "แนะนำ {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "ปริมาณที่เรียกเก็บ · {count} {unit}",
    estimated_total: "ยอดรวมโดยประมาณ",
    enter_area: "กรอกความกว้างและความยาว",
    enter_volume: "กรอกความกว้าง ความยาว และความสูง",
    check_dimensions: "ตรวจสอบขนาดที่ทำเครื่องหมายไว้",
    minimum_size: "ปริมาณขั้นต่ำที่เรียกเก็บ · {count} {unit}",
    invalid_dimension: "กรอก {range} {unit}",
    min_dimension: "อย่างน้อย {min} {unit}",
    max_dimension: "ไม่เกิน {max} {unit}",
    size_unavailable: "ขนาดนี้เกินจำนวนที่มีให้ซื้อ โปรดตรวจสอบขนาดอีกครั้ง",
    update_size: "อัปเดตขนาดในตะกร้า",
    waiting_for_availability: "รอคิวว่าง",
    inform_me_when_available: "รอสิ่งนี้?",
    pay_buy: "จ่ายและซื้อ",
    quantity: "นับ",
    quantity_in_basket: "รายการในรถเข็น",
    count_unit: "x",
    remove: "ลบ",
    add_to_basket: "หยิบใส่ตะกร้า",
    buy: "ซื้อ",
    subscribe_now: "สมัครสมาชิกตอนนี้",
    unsubscribe: "ยกเลิกการสมัคร",
    select_a_subscription_plan: "เลือกแผนก่อน!",
    manage_subscriptions: "จัดการการสมัครรับข้อมูล",
    notifications: {
      inform_add_success: "เราจะแจ้งให้คุณทราบเมื่อพร้อมให้บริการ",
      inform_remove_success: "คุณถูกลบออกจากรายการรอ",
    },
    zip_pin_input: "รหัส ZIP / PIN",
    zip_pin_not_available_msg: "ไม่พร้อมใช้งานในตำแหน่งนี้!",
    zip_pin_placeholder: "เลือกรหัส ZIP/PIN...",
    sales_location: "คุณซื้อจากที่ไหน",
    sales_location_country: "ประเทศ",
    sales_location_state: "รัฐหรือภูมิภาค",
    sales_location_postal: "รหัสไปรษณีย์",
    sales_location_use: "ใช้ตำแหน่งนี้",
    sales_location_saved: "เลือกตำแหน่งแล้ว",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "ทบทวน",
    spec: "ข้อมูลจำเพาะ",
    comments: "ความคิดเห็น",
    price: "ราคา",
    rate: "ประเมิน",
    comment: "ความคิดเห็น",
    warranty: "การรับประกัน",
    return_policy: "นโยบายการคืนสินค้า",
    guide: "แนะนำ",
    shipping: "การส่งสินค้า",
    related_products_title: "สินค้าที่เกี่ยวข้อง",
    related_categories_title: "ค้นพบในคอลเลกชัน",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "ประวัติการสั่งซื้อ",
      profile: "ประวัติของฉัน",
      favorites: "รายการโปรด",
      gift_cards: "บัตรของขวัญ",
      return_requests: "คำสั่งซื้อที่ส่งคืน",
      basket: "ตะกร้าสินค้า",
    },
    user_menu: {
      my_shops: "ร้านค้าของฉัน",
      go_to_admin: "จัดการ {shop_name}",
      exit_from: "ออกจากระบบ {shop_name}",
      logout_failed: "ออกจากระบบไม่สำเร็จ โปรดลองอีกครั้ง",
      chips: "{chips} ชิป",
    },
    login_to_shop: "เข้าสู่ระบบร้านค้า",
    login_to_shop_short: "เข้าสู่ระบบ",
    item_in_basket_message: "{count} รายการนี้อยู่ในรถเข็นของคุณ",
    search_title: "ค้นหาในร้านค้า {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "รถเข็น",
    basket_is_empty: "รถเข็นของคุณว่างเปล่า",
    total_price: "ทั้งหมด",
    view_basket: "รถเข็นของคุณ",
    more: "มากกว่า ...",
    accept_and_pay: "เช็คเอาท์",
    items: "รายการ",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "ถูกปฏิเสธ",
    table: {
      code: "รหัสการสั่งซื้อ",
      reserved: "วันที่",
      delivery_state: "สถานะการจัดส่ง",
      price: "ราคารวม",
      status: "สถานะการชำระเงิน",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "รหัสการสั่งซื้อ",
      items: "รายการ",
      reserved: "วันที่",
      delivery_state: "สถานะล่าสุด",
      price: "ราคารวม",
      status: "สถานะการชำระเงิน",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "บัตรของขวัญ",
      comments: "ความคิดเห็น",
      favorites: "รายการโปรด",
      return_requests: "คืนสินค้า",
      addresses: "ที่อยู่",
      profile: "ข้อมูลส่วนตัว",
      orders: "คำสั่งซื้อ",
      wallets: "กระเป๋าเงิน",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "กระเป๋าเงินของฉัน",
    subtitle: "หากคุณมีสิทธิ์และโปรแกรมคืนเงินเปิดใช้งานอยู่ ส่วนหนึ่งของคำสั่งซื้อของคุณจะถูกเครดิตเข้ากระเป๋าเงินของคุณ คุณสามารถใช้เงินนี้กับการซื้อครั้งถัดไปได้"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"ยอดคงเหลือในกระเป๋าเงินของฉัน",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "คำสั่ง",

    hero: {
      placed: "สั่งซื้อเมื่อ {date}",
      items: "{count} รายการ | {count} รายการ",
      track: "ติดตามพัสดุ",
      cancel_countdown: "เวลาที่เหลือก่อนคำสั่งซื้อนี้จะถูกยกเลิก:",
      pay: { title: "ชำระเงินให้เสร็จสิ้น", lead: "บันทึกคำสั่งซื้อของคุณแล้ว ชำระเงินตอนนี้แล้วเราจะส่งคำสั่งซื้อไปยังผู้ขาย" },
      review: { title: "ได้รับคำสั่งซื้อแล้ว", lead: "ผู้ขายกำลังตรวจสอบคำสั่งซื้อของคุณและจะยืนยันในไม่ช้า" },
      confirmed: { title: "ยืนยันคำสั่งซื้อแล้ว", lead: "ผู้ขายยืนยันคำสั่งซื้อของคุณแล้วและจะเริ่มเตรียมสินค้า" },
      preparing: { title: "กำลังเตรียมคำสั่งซื้อของคุณ", lead: "ผู้ขายกำลังเตรียมคำสั่งซื้อของคุณให้พร้อม" },
      sent: { title: "กำลังจัดส่งถึงคุณ", lead: "จัดส่งคำสั่งซื้อของคุณแล้ว ติดตามได้จากข้อมูลการติดตามด้านล่าง" },
      pickup: { title: "พร้อมให้รับสินค้า", lead: "คำสั่งซื้อของคุณรออยู่ที่จุดรับสินค้า" },
      pickup_action: "รายละเอียดการรับสินค้า",
      delivered: {
        title: "จัดส่งแล้ว",
        lead: "คำสั่งซื้อของคุณเสร็จสมบูรณ์ ขอบคุณที่สั่งซื้อ",
        lead_dated: "คำสั่งซื้อของคุณจัดส่งถึงเมื่อ {date}",
        lead_return: "สินค้าที่เข้าเงื่อนไขสามารถคืนได้จนถึง {date}",
      },
      cancelled: { title: "ยกเลิกคำสั่งซื้อแล้ว", lead: "คำสั่งซื้อนี้ถูกยกเลิกแล้ว" },
    },

    credit_notes: {
      title: "ใบลดหนี้",
      invoice: "ใบแจ้งหนี้ฉบับเดิม",
      issued: "ออกเมื่อ {date}",
      full: "คืนเงินเต็มจำนวน",
      partial: "คืนเงินบางส่วน",
      preview: "ดู PDF",
      preview_named: "ดู PDF ของใบลดหนี้ {number}",
      download: "ดาวน์โหลด PDF",
      download_named: "ดาวน์โหลด PDF ของใบลดหนี้ {number}",
      unavailable: "ไม่สามารถโหลดใบลดหนี้ได้",
      denied: "ไม่สามารถดูใบลดหนี้ด้วยสิทธิ์การเข้าถึงคำสั่งซื้อนี้",
      pdf_unavailable: "ไม่สามารถเปิด PDF นี้ได้ โปรดลองอีกครั้ง",
      retry: "ลองอีกครั้ง",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "การชำระเงิน",
      payment_waiting: "รอการชำระเงิน",
      payment_completed: "จ่าย",
      table: {
        title: "ชื่อ",
        amount: "จำนวน",
        description: "คำอธิบาย",
      },
      total_payment: "จำนวนเงินที่จ่าย",
      discount: "การลดราคา",
      discount_code: "รหัสส่วนลด",
      delivery_fee: "ค่าใช้จ่ายในการจัดส่งสินค้า",
      delivery_fee_after: "ไม่มีค่าขนส่ง",

      total_price: "ราคาสินค้าทั้งหมด",
      total_items_discount: "ส่วนลดรายการ",
      total_price_after_offers: "รวมหลังจากสมัครข้อเสนอ",
      total_order_price_before_tax: "ราคารวมก่อนหักภาษี",

      buyer_payment: "จำนวนเงินที่ผู้ซื้อชำระ",

      payment_is_in_require_capture_message:
        "เราได้รับการชำระเงินของคุณแล้ว แต่ยังไม่ได้ตัดยอด",
      settle_the_earlier_bill_first: "ชำระบิลก่อนหน้านี้ก่อน!",
      total: "ยอดรวม",
      invoice_pdf: "ดาวน์โหลดใบแจ้งหนี้ (PDF)",
      details: "รายละเอียดการชำระเงิน",
      subscribed: "การสมัครสมาชิกใช้งานอยู่",
      unsubscribed: "ยกเลิกการสมัครสมาชิกแล้ว",
      not_paid_yet: "ยังไม่ได้ชำระเงิน",
      cash_review_pending: "กำลังตรวจสอบการชำระเงินสด",
      by_subscription: "ชำระผ่านการสมัครสมาชิก",
      portal: "จัดการการสมัครสมาชิก",
      portal_note: "ประวัติการเรียกเก็บเงิน แพ็กเกจปัจจุบัน และวิธีการชำระเงินที่บันทึกไว้",
    },
    billing: {
      title: "ข้อมูลการเรียกเก็บเงิน",
      tax_id: "เลขประจำตัวผู้เสียภาษี",
    },
    chat: {
      empty: "มีคำถามเกี่ยวกับคำสั่งซื้อนี้ใช่ไหม ส่งข้อความถึงผู้ขายได้ที่นี่",
      placeholder: "เขียนข้อความถึงผู้ขาย",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "ลูกค้าไม่มาตามนัด",
      your_timezone: "เขตเวลาของคุณ",
      provider_time: "เวลาของผู้ให้บริการ",
      add_to_calendar: "เพิ่มลงในปฏิทิน",
      appointment_reminder: "ส่งอีเมลถึงฉันหนึ่งชั่วโมงก่อนเวลานัดหมาย",
      title: "ความคืบหน้าของบริการ",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "คำขอคืนสินค้า",
    },
    files: {
      scan_note: "สแกนไฟล์ที่ดาวน์โหลดด้วยโปรแกรมป้องกันไวรัสก่อนเปิด",
      count: "{count} ไฟล์ | {count} ไฟล์",
      contact: "ติดต่อร้านค้า",
      paused: "การดาวน์โหลดหยุดชั่วคราว",
      paused_until: "การดาวน์โหลดหยุดชั่วคราวจนถึง {date}",
      paused_note: "ไฟล์ของคุณปลอดภัยและคำสั่งซื้อยังอยู่ในบัญชีของคุณ โปรดติดต่อร้านค้า",
      paused_until_note: "โควตาดาวน์โหลดของร้านค้าหมดแล้วในขณะนี้ ไฟล์ของคุณปลอดภัยและคำสั่งซื้อยังอยู่ในบัญชีของคุณ โปรดติดต่อร้านค้าหากคุณต้องการไฟล์เร็วกว่านี้",
      paused_list_note: "โปรดติดต่อร้านค้าหากคุณต้องการไฟล์เร็วกว่านี้",
      gone: "ไฟล์นี้ไม่มีให้ใช้งานแล้ว",
      gone_note: "โปรดติดต่อร้านค้า คำสั่งซื้อและใบเสร็จยังอยู่ในบัญชีของคุณ",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "การถอนคำสั่งซื้อ",
      withdrawn: "คำสั่งซื้อนี้ถูกถอนแล้ว",
      until: "คุณสามารถถอนคำสั่งซื้อนี้ได้จนถึง {date}",
      expired: "ระยะเวลาการถอนคำสั่งซื้อนี้หมดแล้ว",
      expired_on: "ระยะเวลาการถอนคำสั่งซื้อนี้สิ้นสุดเมื่อ {date}",
      no_auto_refund:
        "วิธีการชำระเงินนี้ไม่รองรับการคืนเงินอัตโนมัติ โปรดติดต่อผู้ขาย",
      action: "ถอนคำสั่งซื้อ",
      confirm_title: "ยืนยันการถอนคำสั่งซื้อ",
      confirm_message:
        "การดำเนินการนี้จะขอคืนเงินอัตโนมัติเต็มจำนวนที่ชำระแล้ว หากยังไม่ได้จัดส่งคำสั่งซื้อ ระบบจะยกเลิกคำสั่งซื้อโดยอัตโนมัติ",
      confirm_check:
        "ฉันยืนยันว่าต้องการถอนคำสั่งซื้อนี้และขอคืนเงินเต็มจำนวน",
      confirm_action: "ยืนยันการถอน",
      submitted: "ส่งคำขอถอนคำสั่งซื้อแล้ว",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "จัดส่ง",
      subtitle: "ข้อมูลผู้ซื้อ",
      confirm_received_action: "ยืนยันการรับสินค้า",
      confirm_received_info:
        "คลิกปุ่มยืนยันหากคุณได้รับคำสั่งซื้อ หากจำเป็น คุณจะสามารถส่งผู้อ้างอิงได้หากคุณได้รับการยืนยัน",
      confirm_title: "ได้รับคำสั่งซื้อแล้วหรือยัง",
      confirm_pickup_title: "รับคำสั่งซื้อแล้วหรือยัง",
      confirm_auto: "หากไม่ยืนยัน ระบบจะดำเนินการให้เสร็จสิ้นโดยอัตโนมัติ {when}",
      Recipient: "ผู้รับ",
      bill: "ใบแจ้งหนี้",
      name: "ชื่อ",
      tel: "โทรศัพท์",
      email: "อีเมล",
      country: "ประเทศ",
      state: "สถานะ",
      city: "เมือง",
      address: "ที่อยู่",
      building_no: "อาคารเลขที่",
      unit_no: "หมายเลขหน่วย",
      postal_code: "รหัสไปรษณีย์",
      description: "คำอธิบาย",
      order_delivered: "ส่งคำสั่งซื้อเรียบร้อยแล้ว",
      delivery_time: "เวลาจัดส่ง",
      tracking_code: "รหัสติดตาม",
      tracking_url: "ติดตาม URL",
      copy: "คัดลอก",
      copied: "คัดลอกแล้ว",
      track_carrier: "ติดตามบนเว็บไซต์ผู้ให้บริการขนส่ง",
      delivered_on: "จัดส่งแล้วเมื่อ {date}",
      picked_up_on: "รับสินค้าแล้วเมื่อ {date}",
      cancelled_before_ship:
        "คำสั่งซื้อนี้ถูกยกเลิกก่อนจัดส่ง จะไม่มีการจัดส่งสินค้า",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "อัปเดตการจัดส่ง",
        pickup_title: "อัปเดตการรับสินค้า",
        carrier: "จัดส่งโดย",
        service: "บริการจัดส่ง",
        courier: "พนักงานส่งของของร้าน",
        store: "ร้านค้าจัดส่งเอง",
        call_courier: "โทรหาพนักงานส่งของ",
        waiting: "ข้อมูลการติดตามจะแสดงที่นี่เมื่อจัดส่งคำสั่งซื้อแล้ว",
        waiting_pickup:
          "คุณจะเห็นที่นี่เมื่อคำสั่งซื้อพร้อมให้รับ",
        placed: "สั่งซื้อแล้ว",
        scheduled: "นัดผู้ให้บริการขนส่งเข้ารับพัสดุแล้ว",
        sent_service: "ส่งมอบให้ {carrier} แล้ว",
        sent_courier: "ส่งมอบให้พนักงานส่งของแล้ว",
        sent_store: "จัดส่งโดย {seller}",
        ready: "พร้อมให้รับสินค้า",
        ready_note: "คำสั่งซื้อของคุณรออยู่ที่จุดรับสินค้า",
        transit: "อยู่ระหว่างขนส่ง",
        transit_service:
          "{carrier} กำลังขนส่งพัสดุของคุณ ข้อมูลสแกนล่าสุดจากผู้ให้บริการขนส่งจะแสดงที่นี่",
        transit_courier: "{carrier} กำลังเดินทางไปส่งคำสั่งซื้อของคุณ",
        transit_store:
          "{seller} จัดส่งคำสั่งซื้อนี้เอง วิธีนี้ไม่มีการติดตามแบบเรียลไทม์",
        scan: "อัปเดตจากผู้ให้บริการขนส่ง",
        cod_paid: "เก็บเงินปลายทางแล้ว",
        delivered: "จัดส่งแล้ว",
        delivered_note: "ส่งมอบให้ผู้รับแล้ว",
        picked_up: "รับสินค้าแล้ว",
        picked_up_note: "รับที่จุดรับสินค้าแล้ว",
        returned: "ส่งคืนผู้ขายแล้ว",
        returned_note: "พัสดุถูกส่งกลับและไม่ได้ถึงมือคุณ",
        canceled: "ยกเลิกการจัดส่งแล้ว",
        canceled_note: "ผู้ขายหรือผู้ให้บริการขนส่งยกเลิกการจัดส่งนี้",
        next_delivery: "การจัดส่ง",
        next_pickup: "การรับสินค้า",
      },

      notifications: {
        confirm_delivery: "คำสั่งซื้อของคุณได้รับการยืนยันแล้ว",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "รับประกันความแท้ของสินค้า",
      return: "กลับ",
      return_item: "คืนสินค้า",
      customized: "ปรับแต่งแล้ว",
      waiting_confirm: "รอผู้ขายยืนยันสินค้านี้",
      returnable_until: "คืนได้จนถึง {date}",
      return_requested: "ขอคืนสินค้าแล้ว",
      view_request: "ดูคำขอ",
      table: {
        product: "ชื่อผลิตภัณฑ์",
        count: "นับ",
        unit_price: "ราคาต่อหน่วย",
        total_price: "ราคารวม",
        discount: "การลดราคา",
        final_price: "ราคาสุดท้าย",
        returned: "กลับมาแล้ว",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "กลับ",
    count_input: "จำนวนสินค้าที่ส่งคืน",
    count_input_message: "คืนสินค้าได้กี่ชิ้น?",
    reason_input: "เหตุผลในการคืนสินค้า",
    reason_input_message: "เลือกเหตุผลในการคืนสินค้านี้",
    note_input: "คำอธิบาย",
    note_input_hint: "อธิบายสาเหตุการคืนสินค้า ..",
    note_input_message:
      "อธิบายเหตุผลในการคืนสินค้านี้หากจำเป็น",
    media_message:
      "คุณสามารถอัปโหลดรูปภาพ เสียง หรือวิดีโอของผลิตภัณฑ์ได้ที่นี่ เพื่อรับการสนับสนุนที่ดีขึ้นสำหรับข้อมูลสถานะผลิตภัณฑ์ การเลือกไฟล์จะส่งและยืนยันโดยอัตโนมัติ",
    video: "วีดีโอ",
    voice: "เสียง",
    add_action: "ส่งคำขอคืนสินค้า",
    notifications: "คำขอส่งคืนของคุณได้รับการลงทะเบียนเรียบร้อยแล้ว",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "คำสั่ง",
    info: {
      title: "ซื้อผลิตภัณฑ์เสมือน",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "ข้อมูลส่วนตัวของฉัน",
    name: "ชื่อ",
    email: "อีเมล",
    tel: "โทร",
    identity: "การตรวจสอบสิทธิ์",
    success_kyc: "ตรวจสอบแล้ว KYC",
    no_kyc: "ไม่มี KYC",
    club: "ระดับผู้ใช้",
    subscription: "สมัครสมาชิกข่าว",
    leave_shop: "ออกจากร้านนี้และลบระดับลูกค้าทั้งหมด",
    leave_shop_action: "ออกจากร้าน",
    edit_personal_info: "แก้ไขข้อมูลส่วนตัว",
    leave_dialog: {
      title: "ออกจากร้าน",
      message:
        "การยกเลิกการสมัครใช้บริการร้านค้านี้จะไม่ลบข้อมูลการสั่งซื้อและบันทึกของคุณ",
      action: "ออกจาก",
    },
    notifications: {
      leave_success: "ออกจากร้าน",
    },
    club_table: {
      discount: "การลดราคา",
      limit: "ขีดจำกัด",
      currency: "สกุลเงิน",
      free_shipping: "จัดส่งฟรี",
    },

    my_profile: {
      title: "โปรไฟล์ของฉัน",
      subtitle: "นี่คือข้อมูลโปรไฟล์ลูกค้าของฉันสำหรับร้านค้า",
      edit_action: "แก้ไขโปรไฟล์"
    },
    subscribe_status: {
      subscribed: "ฉันสมัครรับข่าวสารและโปรโมชันล่าสุดทางอีเมลแล้ว",
      unsubscribed: "ฉันไม่ได้สมัครรับข่าวสารหรือโปรโมชันใด ๆ ทางอีเมล"
    },
    my_club: {
      subtitle: "ระดับคลับของฉันและสิทธิประโยชน์"
    },
    kyc: {
      subtitle: "นี่คือข้อมูลระบุตัวตนระดับสากลของฉัน"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "เงินมัดจำการจอง",
    deposit_preview: {
      now: "มัดจำตอนนี้",
      confirms: "ผู้ขายยืนยัน",
      manual: "ไม่มีการหักเงินอัตโนมัติ",
      later: "จ่ายหลังยืนยัน",
      note: "เงินมัดจำจะหักออกจากยอดรวม ชำระส่วนที่เหลือได้ที่หน้าคำสั่งซื้อของคุณ",
      refunds: "การคืนเงินมัดจำ",
      rate: "{percent}% ของเงินมัดจำ",
      kept: "ผู้ขายเก็บไว้",
    },
    service_balance: "ยอดคงเหลือหลังผู้ขายยืนยัน",
    service_cancel_refund: "เงินคืนเมื่อยกเลิก",
    service_no_show_refund: "เงินคืนเมื่อไม่มาตามนัด",
    service_other_refund: "ยอดชำระอื่นทั้งหมดจะได้รับคืนเต็มจำนวน",
    service_deposit_separate: "โปรดแยกสั่งบริการที่ต้องวางเงินมัดจำ",
    vendor_service_contact_notice: "ผู้ขายที่ดูแลคำสั่งซื้อนี้จะเห็นอีเมลของคุณ รวมถึงชื่อหรือหมายเลขโทรศัพท์หากคุณกรอกไว้",
    order_summary: "สรุปคำสั่งซื้อ",
    bill_unavailable: "ไม่สามารถคำนวณยอดรวมได้",
    retry_bill: "ลองอีกครั้ง",
    title: "ตะกร้าสินค้า",
    total_price: "จำนวนเงินทั้งหมด",
    shipping: "ค่าใช้จ่ายในการจัดส่งสินค้า",
    free_shipping: "จัดส่งฟรี",
    shipping_not_pay: "ไม่รวม",
    total_discount: "ส่วนลดทั้งหมด",
    customer_club: "สมาชิกคลับลูกค้า",
    customer_club_discount: "ส่วนลดสมาชิก",
    final_price: "ชำระเงินงวดสุดท้าย",
    lead_time: "เวลาเตรียมการ",
    lead_time_unit: "ชั่วโมง",
    receive_time: "เวลาจัดส่งที่ต้องการ",
    select_time: "เลือกเวลาจัดส่ง",
    no_select_time: "โดยเร็วที่สุด",
    transportation_type: "ประเภทการจัดส่ง",
    days_input: "วันที่จัดส่ง",
    days_input_label: "วัน",
    days_input_no_data: "เลือกอย่างน้อยหนึ่งวัน",
    time_input: "เวลาจัดส่ง",
    time_input_label: "จัดส่งที่",
    time_input_label_no_data: "เลือกช่วงเวลาอย่างน้อยหนึ่งช่วงเวลา",
    support_cod: "เก็บเงินปลายทาง",
    not_support_cod: "ไม่สามารถชำระเงินในประเทศได้!",
    final_confirm_action: "การยืนยันการสั่งซื้อขั้นสุดท้าย",
    pay_and_complete_action: "จ่ายตอนนี้",
    pre_confirm_service: "ส่งคำขอ",
    cross_selling_discount: "ส่วนลดการสะสม",

    errors: {
      no_address: "เลือกที่อยู่ที่คุณต้องการให้จัดส่งคำสั่งซื้อของคุณ",
      no_phone: "กรอกเบอร์ติดต่อเพื่อประสานงานการรับสินค้า",
      select_billing_country: "เลือกประเทศสำหรับการเรียกเก็บเงินของคุณ",
      select_billing_state: "เลือกเขตภาษีของคุณ",
    },
    same_billing_address: "ข้อมูลการเรียกเก็บเงินเหมือนกับข้อมูลผู้รับ",
    invoice_recipient: "ผู้รับใบแจ้งหนี้",
    same_billing_address_desc:
      "ที่อยู่สำหรับการเรียกเก็บเงินจะเหมือนกับที่อยู่ในการจัดส่ง",
    custom_billing_info: "ข้อมูลการเรียกเก็บเงินที่แตกต่างกัน",
    custom_billing_info_desc:
      "คุณสามารถป้อนหมายเลขภาษีของคุณและตั้งค่าที่อยู่อื่นสำหรับการเรียกเก็บเงิน",
    basket_empty: "ตะกร้าว่างเปล่า",
    browse_products: "เลือกซื้อสินค้าต่อ",
    extra_shipping_count: "คุณจะได้รับ {count} แพ็คเกจ",
    select_location_error:
      "ค้นหาสถานที่รับสินค้าบนแผนที่และคลิกที่ตัวบ่งชี้ที่อยู่ตรงกลางแผนที่เพื่อระบุที่อยู่ที่แน่นอนของผู้รับ",

    billing_business_desc: "เป็นบัญชีธุรกิจที่มีหมายเลขภาษี",
    billing_personal_desc: "มันเป็นบัญชีส่วนบุคคล",
    business_vat: {
      enter_details: "กรอกข้อมูลการเรียกเก็บเงิน",
      street_address: "บ้านเลขที่ ถนน",
      number_hint: "สำหรับการตรวจสอบภาษีมูลค่าเพิ่มของสหภาพยุโรป ให้ใส่รหัสประเทศนำหน้า",
      verification_details:
        "การตรวจสอบจะส่งเลขทะเบียนภาษีมูลค่าเพิ่มและข้อมูลธุรกิจของคุณไปยังระบบแลกเปลี่ยนข้อมูลภาษีมูลค่าเพิ่มของสหภาพยุโรป (VIES)",
      verify: "ตรวจสอบเลขทะเบียนภาษีมูลค่าเพิ่ม",
      complete_details: "กรอกชื่อธุรกิจที่จดทะเบียนและที่อยู่สำหรับเรียกเก็บเงินให้ครบถ้วนเพื่อตรวจสอบ",
      verified: "ตรวจสอบเลขทะเบียนภาษีมูลค่าเพิ่มและข้อมูลธุรกิจแล้ว คำสั่งซื้อนี้ใช้กฎภาษีมาตรฐาน",
      reverse_charge: "ตรวจสอบภาษีมูลค่าเพิ่มแล้ว สินค้าที่เข้าเงื่อนไขในคำสั่งซื้อนี้ใช้หลักการเรียกเก็บภาษีแบบย้อนกลับ (Reverse Charge)",
      invalid: "ไม่สามารถตรวจสอบเลขทะเบียนภาษีมูลค่าเพิ่มได้ โปรดตรวจสอบหมายเลขและประเทศ ระบบจะใช้กฎภาษีมาตรฐาน",
      unavailable: "การตรวจสอบภาษีมูลค่าเพิ่มไม่พร้อมใช้งานชั่วคราว ระบบจะใช้กฎภาษีมาตรฐาน",
      identity_unconfirmed: "VIES ไม่สามารถยืนยันข้อมูลธุรกิจนี้ได้ โปรดตรวจสอบชื่อและที่อยู่ที่จดทะเบียนไว้ ระบบจะใช้กฎภาษีมาตรฐาน",
      not_eligible: "คำสั่งซื้อนี้ไม่เข้าเงื่อนไขการตรวจสอบภาษีมูลค่าเพิ่มของสหภาพยุโรป ระบบจะใช้กฎภาษีมาตรฐาน",
      save_failed: "ไม่สามารถบันทึกการเปลี่ยนแปลงข้อมูลการเรียกเก็บเงินได้",
      retry_save: "ลองบันทึกอีกครั้ง",
    },
    removed_items: {
      title: "ไม่รวมอยู่ในคำสั่งซื้อนี้",
      hint: "คุณยังซื้อสินค้าที่เหลือในตะกร้าได้ หากตำแหน่งหรือที่อยู่ของคุณไม่ถูกต้อง โปรดแก้ไข แล้วสินค้าจะกลับมาอยู่ในตะกร้า",
    },

    no_billing_title: "ไม่มีการเรียกเก็บเงิน",
    no_billing_desc: "เว้นที่อยู่สำหรับการเรียกเก็บเงินว่างไว้",

    can_pay_cod_message:"คุณสามารถชำระคำสั่งซื้อนี้เป็นเงินสดเมื่อได้รับสินค้า",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "ชั่วโมง",
    count_input: "นับ",
    edit_add_ons: "แก้ไขตัวเลือกเสริม",

    price_changed: "ราคามีการเปลี่ยนแปลง ราคาใหม่:",
    offer: "รับสินค้า {count}x พร้อมส่วนลด {percent}%",
    offer_free: "รับ {count}x ฟรี",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "ที่อยู่ของฉัน",
    subtitle:"ดูที่อยู่ที่บันทึกไว้ของคุณที่นี่ และเพิ่มที่อยู่ใหม่ได้อย่างง่ายดาย",
    new_action: "ที่อยู่ใหม่",
    receiver: "ผู้รับ",
    address: "ที่อยู่",
    building_no: "ป้ายทะเบียนรถ",
    building_unit: "หน่วย",
    postcode: "รหัสไปรษณีย์",
    tel: "โทร",
    description: "บันทึก",

    map: {
      title: "ที่อยู่ของฉัน",
      confirm: "การลงทะเบียนที่อยู่",
      address_type: "ที่อยู่",
      receptor_type: "ผู้รับ",
    },
    add_dialog: {
      title: "ชื่อที่อยู่ใหม่",
      message: "ป้อนชื่อสำหรับที่อยู่ใหม่",
      address_name_input: "ที่อยู่ (จำเป็น)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "คำขอคืนสินค้า",
    subtitle:"ดูคำขอคืนสินค้าของคุณที่นี่ สำหรับสินค้าที่มีนโยบายคืนสินค้า คุณสามารถส่งคำขอคืนสินค้าได้ที่หน้าคำสั่งซื้อ",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "สิ่งที่อยากได้",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "ความคิดเห็นของฉัน",
    first_post: "โพสต์แรก",
    last_edit: "แก้ไขล่าสุด",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "บัตรของขวัญของฉัน",
    add_action: "เพิ่มบัตร",
    add_card_dialog: {
      title: "เพิ่มบัตรของขวัญ",
      message:
        "ป้อนหมายเลขบัตรและรหัสความปลอดภัย บัตรของขวัญจะถูกเพิ่มในบัญชีของคุณ",
      card_number_input: "หมายเลขบัตร",
      info: "หมายเหตุ: เมื่อซื้อจากร้านค้า คุณจะเห็นตัวเลือกในการชำระเงินด้วยบัตรของขวัญ เมื่อเลือกตัวเลือกนี้ จำนวนเงินที่เติมเงินของคุณจะถูกหักออกจากยอดสั่งซื้อ",
      add_action: "การลงทะเบียนบัตร",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "เปรียบเทียบสินค้า",
    action_button: "เปรียบเทียบ",

    /** {@see SComparisonList} **/
    list: {
      no_data: "ไม่มีการเพิ่มสินค้าในรายการเปรียบเทียบ",
      price: "ราคา",
      type: "พิมพ์",
      brand: "ยี่ห้อ",
      warranty: "การรับประกัน",
      variants_comparison: "เปรียบเทียบตัวเลือกสินค้า",
      spec: "ข้อกำหนดทางเทคนิค",
      pros: "ข้อดี",
      cons: "ข้อเสีย",
      user_review: "ความคิดเห็นของผู้ใช้",
      rating: "เรตติ้ง",
      rating_count: "จำนวนรีวิว",
      info: "คุณสามารถแบ่งปันตารางเปรียบเทียบสินค้านี้กับเพื่อนของคุณโดยส่งลิงก์ต่อไปนี้ หรือเข้าถึงในภายหลังโดยบันทึกลิงก์นี้",
      copy_action: "คัดลอกลิงค์เปรียบเทียบ",
      check_list: ["ใช่", "มี"],
      cross_list: ["ไม่", "ไม่ได้"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "ต้นฉบับเท่านั้น",
    only_has_discount: "ลดราคาเท่านั้น",
    price_range: "ช่วงราคา",
    brands: "ยี่ห้อ",
    main_shop_page: "หน้าหลักร้านค้า",
    home: "บ้าน",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "เรียน {user} คุณได้ซื้อผลิตภัณฑ์นี้ คุณคิดอย่างไรเกี่ยวกับผลิตภัณฑ์นี้?",
    notification: {
      title: "ยินดีด้วย",
      message: "ความคิดเห็นของคุณได้รับการบันทึกแล้ว",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "บล็อก",
    add_new_blog: "บล็อกใหม่",
    popular: "เป็นที่นิยม",
    topics: "หัวข้อ",
    suggestions: "ข้อเสนอแนะ",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "เกี่ยวกับเรา",
    terms: "เงื่อนไขการใช้บริการ",
    privacy: "นโยบายความเป็นส่วนตัว",
    contact_us: "ติดต่อเรา",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "แบบฟอร์มติดต่อเรา",
    name: "ชื่อ",
    email: "อีเมล",
    phone: "โทรศัพท์",
    message: "ข้อความ",
    notifications: {
      success: "ข้อความของคุณถูกส่งแล้ว.",
    },
    submitted_title: "ขอขอบคุณที่ติดต่อเรา!",
    submitted_message:
      "ขอขอบคุณที่สละเวลาติดต่อเรา ได้รับข้อความของคุณแล้ว และทีมงานของเรากำลังตรวจสอบอยู่ เราจะตอบกลับโดยเร็วที่สุด และขอขอบคุณสำหรับความอดทนของคุณในช่วงเวลานี้ ความสนใจและข้อเสนอแนะของคุณเป็นสิ่งสำคัญสำหรับเรา และเรามุ่งมั่นที่จะให้การสนับสนุนที่ดีที่สุดแก่คุณ",
  },
  store_chat: {
    title: "แชท",
    open_chat: "แชทกับเรา",
    close: "ปิดแชท",
    write: "พิมพ์ข้อความ",
    photo: "เพิ่มรูปภาพ",
    photo_sign_in: "เข้าสู่ระบบเพื่อเพิ่มรูปภาพ",
    photo_invalid: "เลือกรูป PNG, JPEG หรือ WebP ขนาดไม่เกิน 5 MB",
    photo_label: "รูปภาพ",
    remove_photo: "ลบรูปภาพ",
    emoji: "อีโมจิ",
    hello: "สวัสดีคุณ {name}",
    hello_guest: "สวัสดี",
    help: "ให้เราช่วยอะไรดี?",
    open: "เปิดอยู่ตอนนี้",
    open_until: "เปิดอยู่ ถึง {time}",
    closed: "ปิดแล้วตอนนี้",
    closed_until: "ปิดอยู่ จะเปิด {time}",
    back_at: "กลับมา {time}",
    day_time: "{day} เวลา {time}",
    answer_minutes: "ปกติตอบภายในไม่กี่นาที",
    answer_hours: "ปกติตอบภายในหนึ่งชั่วโมง | ปกติตอบภายใน {count} ชั่วโมง",
    answer_days: "ปกติตอบภายในหนึ่งวัน | ปกติตอบภายใน {count} วัน",
    answer_morning: "เราจะตอบในตอนเช้า",
    answer_open: "เราจะตอบเมื่อเปิดทำการอีกครั้ง",
    team: "{names} พร้อมตอบที่นี่ | {names} พร้อมตอบที่นี่",
    answered: "{name} ตอบคุณแล้ว",
    typing: "กำลังพิมพ์…",
    from: "{name} จาก {shop}",
    about: "เกี่ยวกับ {name}",
    this_product: "สินค้านี้",
    order: "คำสั่งซื้อ {code}",
    quick: "คำตอบด่วน",
    conversations: "การสนทนาของคุณ",
    sign_in: "เข้าสู่ระบบ",
    sign_in_help: "ดูการสนทนาและคำสั่งซื้อของคุณ",
    fresh: "การสนทนาใหม่",
    start: "เริ่มการสนทนาใหม่",
    end: "จบการสนทนา",
    ended: "จบการสนทนาแล้ว {day}",
    rate: "บริการของเราเป็นอย่างไร?",
    rate_help: "{name} และทีมงานจะเห็นคะแนนของคุณ",
    rate_help_team: "ทีมงานของเราจะเห็นคะแนนของคุณ",
    thanks: "ขอบคุณ!",
    rate_1: "แย่",
    rate_2: "ไม่ค่อยดี",
    rate_3: "พอใช้",
    rate_4: "ดี",
    rate_5: "ยอดเยี่ยม",
    where: "ให้เราตอบกลับไปที่ไหน?",
    where_help: "เราจะส่งคำตอบให้ที่นี่และทางอีเมล",
    name: "ชื่อของคุณ",
    send_message: "ส่งข้อความ",
    sent_title: "ส่งข้อความแล้ว",
    away: "ตอนนี้เราปิดแล้ว เราจะส่งคำตอบทางอีเมลด้วย",
    away_until: "ตอนนี้เราปิดแล้ว และจะเปิด {time} เราจะส่งคำตอบทางอีเมลด้วย",
    sent: "ส่งแล้ว",
    not_sent: "ส่งไม่สำเร็จ",
    retry: "ลองอีกครั้ง",
    copy_code: "คัดลอกโค้ด",
    off: "ส่วนลด",
    use_in_cart: "ใช้ในตะกร้า",
    used: "ใช้ในตะกร้าแล้ว",
    cart_empty: "เพิ่มสินค้าลงตะกร้าก่อน แล้วจึงใช้โค้ดนี้",
    from_price: "เมื่อซื้อตั้งแต่ {price}",
    up_to: "สูงสุด {price}",
    until: "ถึง {date}",
    gift_card: "บัตรของขวัญ",
    gift_added: "เพิ่มเข้าบัญชีของคุณแล้ว",
    gift_cards: "ดูบัตรของขวัญของฉัน",
    in_cart: "อยู่ในตะกร้าแล้ว",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "ยืนยันการชำระเงิน",
      payment_success: "ชำระเงินเรียบร้อยแล้ว",
      buy_title: "ซื้อ",
      pay_by_giftcards: "คำสั่งซื้อของคุณได้รับการชำระเงินด้วยบัตรของขวัญ",
      free_order: "คำสั่งซื้อของคุณฟรี",
      pay_by_cod: "เพิ่มคำสั่งซื้อของคุณเป็นเงินสดในการจัดส่งแล้ว",
      pay_by_dir:
        "เพิ่มคำสั่งซื้อของคุณสำเร็จแล้ว ตอนนี้คุณสามารถชำระเงินด้วยการโอนเงินโดยตรงแล้วอัปโหลดใบเสร็จรับเงินในหน้าคำสั่งซื้อ",
      pay_title: "การชำระเงิน",
      qr_code_payment: "สร้างที่อยู่รหัส QR การชำระเงินแล้ว",
      connecting_to_online_gateway: "การเชื่อมต่อกับเกตเวย์การชำระเงินออนไลน์",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "ยังคงอยู่ที่จุดเริ่มต้น",
    title_between_start_end: "ยังคงอยู่จนจบ",
    title_after_end: "ที่เสร็จเรียบร้อย",
    title_no_start_end: "ไร้กาลเวลา!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "คุณสามารถรับของขวัญได้หนึ่งชิ้นต่อคำสั่งซื้อ",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "เลือกคูปอง",
    coupon_code: "รหัสคูปอง",
    add_coupon: "เพิ่มคูปอง",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "แบบฟอร์มอะโวคาโดไม่ได้เปิดใช้งาน!",
    last_update: "การปรับปรุงครั้งล่าสุด:",
    step1:
      "1. ป้อนชื่อและรายละเอียดของสินค้าที่คุณต้องการสั่งซื้อ แล้วคลิกปุ่ม เพิ่ม",
    title_plc: "ป้อนชื่อผลิตภัณฑ์",
    description_plc: "คุณมีคำอธิบายผลิตภัณฑ์เพิ่มเติมหรือไม่?",
    link_plc: "คุณมีลิงค์ไปยังผลิตภัณฑ์หรือไม่?",
    image: "ภาพสินค้า",
    image_msg: "คุณสามารถส่งภาพสินค้าได้หากต้องการ",
    add_item: "เพิ่มรายการ",
    items_list: "รายการสินค้าที่ต้องการ",
    currency_msg: "คุณต้องชำระเงินตามจำนวนการสั่งซื้อนี้ด้วยสกุลเงินนี้",
    step2:
      "2. หลังจากเพิ่มรายการที่ต้องการทั้งหมดแล้ว ให้คลิกที่ปุ่มคำขอตรวจสอบคำสั่งซื้อ ในขั้นตอนนี้ เราจะตรวจสอบคำสั่งซื้อและแจ้งให้คุณทราบเกี่ยวกับราคา เมื่อคลิกที่ลิงค์นี้ คุณจะสามารถเห็นราคาและลิงค์การชำระเงิน",
    order_action: "สั่งซื้อลงทะเบียน",
    show_all: "แสดงทั้งหมด",
    show_accepted: "แสดงรายการที่ยืนยันแล้ว",
    last_orders: "รายการคำสั่งซื้อล่าสุดของคุณ",
    pending_status: "ภายใต้การทบทวน",
    check_now: "ตรวจสอบคำสั่งซื้อ",
    add_new_order: "ทำการสั่งซื้อใหม่",
    pay_online: "ชำระเงินออนไลน์",
    pricing_not_completed_message:
      "คำสั่งซื้อของคุณอยู่ระหว่างการตรวจสอบ คำสั่งซื้อของคุณจะได้รับการตรวจสอบและกำหนดราคาเร็วๆ นี้ และคุณจะสามารถชำระเงินตามคำสั่งซื้อได้",

    select_address_message:
      "โปรดป้อนที่อยู่ของคุณ จากนั้นคุณสามารถส่งคำสั่งซื้อได้",

    delete_item_dialog: {
      title: "นำสินค้าออกจากตะกร้าสินค้า",
      message: "คุณต้องการลบรายการนี้ออกจากรถเข็นหรือไม่?",
      action: "ใช่ ลบ",
    },

    notifications: {
      order_success: "ส่งคำสั่งซื้อของคุณสำเร็จแล้ว",
      delete_success: "ลบรายการแล้ว",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "การสร้างคำสั่งซื้อ",
    message:
      "สร้างรายการสินค้าที่คุณต้องการซื้อโดยการสแกนรหัสสินค้า",

    currency_msg: "สกุลเงินที่คุณต้องการชำระด้วย",
    order_action: "การชำระเงิน",
    add_new_order: "ออเดอร์ใหม่",
    continue_order: "สั่งต่อ",

    delete_item_dialog: {
      title: "นำสินค้าออกจากตะกร้าสินค้า",
      message: "คุณต้องการลบรายการนี้ออกจากรถเข็นหรือไม่?",
      action: "ใช่ ลบ",
    },
    notifications: {
      order_success: "ส่งคำสั่งซื้อของคุณสำเร็จแล้ว",
      delete_success: "ลบรายการแล้ว",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "อัพโหลดภาพใบเสร็จรับเงิน",
    upload_payment_receipt_done:
      "✔ คุณอัปโหลดภาพใบเสร็จแล้ว รอการอนุมัติจากเรา หากต้องการเปลี่ยน คุณสามารถแทนที่รูปภาพก่อนหน้าด้วยรูปภาพใหม่ได้",
    public_form_title: "ข้อมูลบัญชีสำหรับการโอนเงิน",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "สิ่งที่ต้องทำ",
      message: "ระบุชื่องานที่คุณต้องการทำและแจ้งให้ผู้ซื้อทราบว่ามีความคืบหน้ามากน้อยเพียงใด",
    },
    booking: {
      title: "การจอง / การจอง",
      message: "คำสั่งซื้อนี้จะได้รับการดำเนินการตามเวลาที่กำหนด ลูกค้าได้เลือกช่วงเวลาที่ต้องการ หากต้องการเปลี่ยนแปลงในช่วงเวลาที่เลือก แจ้งให้ลูกค้าทราบ",

      selected_checkin: "เลือกเช็คอินโดยลูกค้า",
      selected_checkout: "เลือกเช็คเอาท์โดยลูกค้า",
      change_days_question:
        "คุณต้องการเปลี่ยนแปลงในช่วงวันที่ลูกค้าเลือกหรือไม่?",
      show_calendar: "แสดงปฏิทินการสั่งซื้อ",
    },
    pricing: {
      title: "ราคา",
      message: "คุณคิดค่าบริการเท่าไหร่?",
    },
    subscription: {
      title: "สมัครสมาชิก",
      message:
        "คุณสามารถเลือกระยะเวลาการสมัครสมาชิกได้โดยการซื้อบริการนี้เป็นรายวัน แจ้งให้ผู้ซื้อทราบหากคุณต้องการเปลี่ยนค่าเริ่มต้นที่คุณได้ป้อนไว้",
      duration: "ระยะเวลาการสมัครสมาชิก",
    },
    charge: {
      title: "ค่าใช้จ่าย",
      message:
        "คุณได้ระบุการเรียกเก็บเงินสำหรับรายการนี้ คุณสามารถเปลี่ยนจำนวนเงินที่เรียกเก็บสำหรับสินค้าที่ลูกค้าซื้อได้",
      charge: "ค่าใช้จ่าย",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "กำลังรอตรวจสอบการเข้าถึง...",
    no_access_message:
      "ขออภัย คุณไม่สามารถเข้าถึงร้านค้าของเราได้<br/> กรุณาติดต่อเรา.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "แบ่งปันคำสั่ง",
    title: "แบ่งปันคำสั่งนี้กับผู้อื่น",
    message:
      "เป็นลิงก์ที่ปลอดภัย แชร์กับคนที่คุณรู้จักเท่านั้น ทุกคนที่มีลิงก์นี้สามารถทำซ้ำคำสั่งซื้อของคุณและดูที่อยู่ที่เลือกได้ จะมีข้อมูลเกี่ยวกับรถเข็นปัจจุบันของคุณ",
    valid_period: "ลิงก์นี้จะหมดอายุหลังจาก 48 ชั่วโมง",
    import_order_action: "คำสั่งนำเข้า",
    retrieve_dialog_title: "เรียกคำสั่งภายนอก",
    address_included: "แบ่งปันรายการตะกร้า + ที่อยู่",
    address_excluded: "แชร์เฉพาะรายการตะกร้า",
    shared_cart_title: "ตะกร้าที่แชร์กับคุณ",
    shared_cart_help: "ตรวจดูสินค้าเหล่านี้และเพิ่มลงในตะกร้าเมื่อคุณพร้อม",
    shared_cart_quantity: "จำนวน: {count}",
    shared_cart_action: "เพิ่มลงในตะกร้าของฉัน",
    shared_cart_added: "เพิ่มสินค้าลงในตะกร้าแล้ว",
    shared_cart_add_failed: "ไม่สามารถเพิ่มสินค้าได้ โปรดลองอีกครั้ง",
    shared_cart_unavailable: "ลิงก์ตะกร้านี้ใช้งานไม่ได้ โปรดขอให้ร้านค้าส่งลิงก์ใหม่ให้คุณ",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "ราคา",
    inventory: "รายการสิ่งของ",
    discount: "การลดราคา",
  },

  rating: {
    product_rating_message:
      "ผลิตภัณฑ์นี้ได้รับคะแนน {rate} จาก 5 ดาวและให้คะแนนโดย {rate_count} คน",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "สำรวจ!",
      same_tags_subtitle: "ค้นหารายการที่เกี่ยวข้องที่น่าทึ่งมากขึ้น",
      same_category_subtitle: "ค้นหารายการที่โดดเด่นอื่น ๆ ในหมวดนี้",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "สั่ง {product} พร้อมกับ",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "ดูร้านค้าของ {vendor}",
  },

  login: {
    welcome: "ยินดีต้อนรับ",
  },


};
