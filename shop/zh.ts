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
    buy_in_store: "前往商店购买",
    buy_handoff: "前往商店完成购买。",
    open_image: "打开商品图片",
    select_media: "选择媒体 {number}",
    previous_media: "上一个媒体",
    next_media: "下一个媒体",
    price_unavailable: "暂无价格",
    price_unavailable_help: "所选规格的价格暂不可用。请前往商店查看当前价格。",
  },
  /** @see SShopProductRatingView **/
  surveys: ["非常差", "差", "一般", "好", "非常好"],

  /** @see SFooterSection **/
  footer: {
    map: "地图",
    email: "电子邮件",
    phone: "电话",
    address: "地址",

    copyright:
      "内容仅限非商业用途,需注明来源（链接至 {shop_title}）。{shop_title} 保留所有权利。",
    powered_by: "技术支持",
    privacy: "隐私政策",
    term_of_use: "使用条款",
    shop_app_setting: "店铺设置和 GDPR",

    dialog_setting: {
      title: "店铺应用设置",
      app_list: "应用列表",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "售罄",
    review_unit: "条评价",
    not_original: "非原版",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "筛选",
    native: {
      title: "应用程序登录",
      message:
        "此应用程序需要访问您的商店帐户信息。这包括访问姓名、联系电话、地址、电子邮件、订单历史记录、订购和在该商店发表评论。",
      message_bold:
        "请务必使用官方商店应用程序进入该商店。",
    },
  },

  /** @see SortView **/
  sort: {
    title: "排序方式",
    title_small: "排序方式..",
    nothing: "无",
    most_views: "最多浏览",
    most_likes: "最受欢迎",
    most_recent: "最新上架",
    most_sell: "最畅销品",
    cheapest: "价格最低",
    most_expensive: "价格最高",
    only_available: "现货商品",
    view_mode: {
      normal: "普通模式",
      grid: "网格模式",
      list: "列表模式",
      insta: "瀑布流模式",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "仿品",
    action: "拍卖",
    compare_limit: "最多可对比10件商品",
    compare_add: "加入对比",
    compare_be_in_list: "已在对比列表",

    type: "类型",
    brand: "品牌",
    category: "分类",
    discount: "折扣",
    track_price: "价格追踪",
    waiting_for_auction: "等待拍卖？",
    inform_auction: "通知我拍卖信息",
    return_in_days: "{days} 天退货保证",
    support24h7: "全天候7×24小时支持",
    support_normal: "工作时间支持",
    original_guarantee: "原厂保证",
    cod_payment: "货到付款支持",

    pros: "优点",
    cons: "缺点",

    external_link: "查看更多",
    notifications: {
      congratulation: "恭喜",
      waiting_list_add_success:
        "商品拍卖时我们会通知您。",
      waiting_list_delete_success: "您已退出拍卖等候名单。",
    },

    offer_message: "购买{min_quantity}件,享受{percent}%折扣",
    up_to: "每单最多可购买{per_order}件",
    get_free: "免费获得",
    get_off: "立减 {percent}% ",
    select_a_vendor_message: "请选择供应商。",
    product_description_header: "新品推荐：{product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "计费数量 · {count} {unit}",
    estimated_total: "预估总额",
    enter_area: "请输入宽度和长度",
    enter_volume: "请输入宽度、长度和高度",
    check_dimensions: "请检查标记的尺寸",
    minimum_size: "最低计费 · {count} {unit}",
    invalid_dimension: "请输入 {range} {unit}",
    min_dimension: "至少 {min} {unit}",
    max_dimension: "最多 {max} {unit}",
    size_unavailable: "此尺寸超出可购买数量范围。请检查尺寸。",
    update_size: "更新购物车中的尺寸",
    waiting_for_availability: "等待上架",
    inform_me_when_available: "在等这个商品吗？",
    pay_buy: "支付并购买",
    quantity: "数量",
    quantity_in_basket: "购物车内商品数量",
    count_unit: "件",
    remove: "移除",
    add_to_basket: "添加到购物车",
    buy: "购买",
    subscribe_now: "立即订阅",
    unsubscribe: "取消订阅",
    select_a_subscription_plan: "请先选择订阅方案！",
    manage_subscriptions: "管理订阅",
    notifications: {
      inform_add_success: "我们会在有货时通知您。",
      inform_remove_success: "您已从等候名单中删除。",
    },
    zip_pin_input: "邮政编码/区号",
    zip_pin_not_available_msg: "该地区暂不支持！",
    zip_pin_placeholder: "选择邮政编码/区号...",
    sales_location: "您从哪里购买？",
    sales_location_country: "国家/地区",
    sales_location_state: "州/省/地区",
    sales_location_postal: "邮政编码",
    sales_location_use: "使用此位置",
    sales_location_saved: "已选择位置",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "描述",
    spec: "规格参数",
    comments: "用户评价",
    price: "价格",
    rate: "评分",
    comment: "评论",
    warranty: "保修",
    return_policy: "退货政策",
    guide: "用户指南",
    shipping: "配送信息",
    related_products_title: "可能喜欢",
    related_categories_title: "发现更多分类",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "订单历史",
      profile: "我的资料",
      favorites: "收藏商品",
      gift_cards: "礼品卡",
      return_requests: "退货订单",
      basket: "购物车",
    },
    user_menu: {
      my_shops: "我的店铺",
      go_to_admin: "管理 {shop_name}",
      exit_from: "退出 {shop_name}",
      logout_failed: "无法退出登录，请重试。",
      chips: "{chips} 积分",
    },
    login_to_shop: "登录店铺",
    login_to_shop_short: "登录",
    item_in_basket_message: "购物车中有 {count} 件该商品。",
    search_title: "在店铺 {shop_name} 中搜索",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "购物车",
    basket_is_empty: "您的购物车是空的。",
    total_price: "总价",
    view_basket: "查看购物车",
    more: "更多...",
    accept_and_pay: "结账",
    items: "件商品",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "已拒绝",
    table: {
      code: "订单号",
      reserved: "日期",
      delivery_state: "配送状态",
      price: "总价",
      status: "支付状态",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "订单号",
      items: "商品",
      reserved: "日期",
      delivery_state: "最新状态",
      price: "总价",
      status: "支付状态",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "礼品卡",
      comments: "评论",
      favorites: "收藏",
      return_requests: "退货",
      addresses: "地址",
      profile: "个人资料",
      orders: "订单",
      wallets: "钱包",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "我的钱包",
    subtitle: "如果符合条件且返现计划已启用,您订单的一部分金额将返还到您的钱包。您可以在下次购买时使用这些资金。"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"我的钱包余额",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "订单",

    hero: {
      placed: "下单时间：{date}",
      items: "{count} 件商品 | {count} 件商品",
      track: "跟踪包裹",
      cancel_countdown: "距离此订单自动取消还剩：",
      pay: { title: "请完成付款", lead: "您的订单已保存。立即付款后，我们会将订单发送给卖家。" },
      review: { title: "订单已收到", lead: "卖家正在审核您的订单，很快就会确认。" },
      confirmed: { title: "订单已确认", lead: "卖家已确认您的订单，即将开始备货。" },
      preparing: { title: "您的订单正在备货", lead: "卖家正在为您准备订单。" },
      sent: { title: "正在配送途中", lead: "您的订单已发货。可通过下方的物流信息跟踪。" },
      pickup: { title: "可以取货", lead: "您的订单已在取货点等您领取。" },
      pickup_action: "取货详情",
      delivered: {
        title: "已送达",
        lead: "您的订单已完成。感谢您的购买。",
        lead_dated: "您的订单已于 {date} 送达。",
        lead_return: "符合条件的商品可在 {date} 前退货。",
      },
      cancelled: { title: "订单已取消", lead: "此订单已取消。" },
    },

    credit_notes: {
      title: "退款凭证",
      invoice: "原始发票",
      issued: "开具日期：{date}",
      full: "全额退款",
      partial: "部分退款",
      preview: "查看 PDF",
      preview_named: "查看退款凭证 {number} 的 PDF",
      download: "下载 PDF",
      download_named: "下载退款凭证 {number} 的 PDF",
      unavailable: "无法加载退款凭证。",
      denied: "当前订单访问权限无法查看退款凭证。",
      pdf_unavailable: "无法打开此 PDF，请重试。",
      retry: "重试",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "支付",
      payment_waiting: "等待付款",
      payment_completed: "已付款",
      table: {
        title: "标题",
        amount: "金额",
        description: "描述",
      },
      total_payment: "已付金额",
      discount: "折扣",
      discount_code: "折扣码",
      delivery_fee: "运费",
      delivery_fee_after: "免运费",

      total_price: "商品总价",
      total_items_discount: "商品折扣",
      total_price_after_offers: "优惠后总价",
      total_order_price_before_tax: "税前总价",

      buyer_payment: "买家付款金额",

      payment_is_in_require_capture_message:
        "我们已收到您的付款,但尚未完成确认。",
      settle_the_earlier_bill_first: "请先结清之前的账单！",
      total: "总计",
      invoice_pdf: "下载发票（PDF）",
      details: "付款详情",
      subscribed: "订阅生效中",
      unsubscribed: "订阅已取消",
      not_paid_yet: "尚未付款",
      cash_review_pending: "现金付款核实中",
      by_subscription: "通过订阅支付",
      portal: "管理订阅",
      portal_note: "账单记录、当前方案和已保存的付款方式。",
    },
    billing: {
      title: "账单信息",
      tax_id: "税号",
    },
    chat: {
      empty: "对此订单有疑问？在这里给卖家发消息。",
      placeholder: "输入发给卖家的消息",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "顾客未到场",
      your_timezone: "您的时区",
      provider_time: "服务提供者当地时间",
      add_to_calendar: "添加到日历",
      appointment_reminder: "在预约时间前一小时发邮件提醒我",
      title: "服务进度",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "退货申请",
    },
    files: {
      scan_note: "打开下载的文件前，请先用杀毒软件扫描。",
      count: "{count} 个文件 | {count} 个文件",
      contact: "联系商店",
      paused: "下载已暂停。",
      paused_until: "下载暂停至 {date}。",
      paused_note: "您的文件很安全，订单会保留在您的账户中。请联系商店。",
      paused_until_note: "商店目前的下载额度已用完。您的文件很安全，订单会保留在您的账户中。如需提前获取文件，请联系商店。",
      paused_list_note: "如需提前获取文件，请联系商店。",
      gone: "此文件已不可用。",
      gone_note: "请联系商店。您的订单和收据会保留在您的账户中。",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "撤回订单",
      withdrawn: "此订单已撤回。",
      until: "您可以在 {date} 前撤回此订单。",
      expired: "此订单的撤回期限已过。",
      expired_on: "此订单的撤回期限已于 {date} 结束。",
      no_auto_refund:
        "此付款方式不支持自动退款。请联系卖家。",
      action: "撤回订单",
      confirm_title: "确认撤回订单",
      confirm_message:
        "此操作将为已付金额申请全额自动退款。如果订单尚未发货，将自动取消。",
      confirm_check:
        "我确认要撤回此订单并申请全额退款。",
      confirm_action: "确认撤回",
      submitted: "撤回订单申请已提交。",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "配送",
      subtitle: "买家信息",
      confirm_received_action: "确认收货",
      confirm_received_info:
        "如果您已收到订单,请点击确认按钮。如果需要,您可以在确认收货后提交索赔申请。",
      confirm_title: "收到订单了吗？",
      confirm_pickup_title: "已经取货了吗？",
      confirm_auto: "否则将于{when}自动完成。",
      Recipient: "收件人",
      bill: "发票",
      name: "姓名",
      tel: "电话",
      email: "电子邮件",
      country: "国家",
      state: "州/省",
      city: "城市",
      address: "地址",
      building_no: "楼号",
      unit_no: "单元号",
      postal_code: "邮政编码",
      description: "描述",
      order_delivered: "订单已送达。",
      delivery_time: "送达时间",
      tracking_code: "追踪单号",
      tracking_url: "跟踪网址",
      copy: "复制",
      copied: "已复制",
      track_carrier: "在承运商网站上跟踪",
      delivered_on: "已于 {date} 送达。",
      picked_up_on: "已于 {date} 取货。",
      cancelled_before_ship:
        "此订单在发货前已取消，不会进行配送。",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "物流动态",
        pickup_title: "取货动态",
        carrier: "承运商",
        service: "配送服务",
        courier: "商店配送员",
        store: "商店自行配送",
        call_courier: "致电配送员",
        waiting: "订单发货后，物流动态将显示在这里。",
        waiting_pickup:
          "订单可以取货时，会在这里显示。",
        placed: "已下单",
        scheduled: "已预约承运商揽收",
        sent_service: "已交给{carrier}",
        sent_courier: "已交给配送员",
        sent_store: "由{seller}发货",
        ready: "可以取货",
        ready_note: "您的订单已在取货点等您领取。",
        transit: "运输中",
        transit_service:
          "{carrier}正在运送您的包裹。最新的物流扫描记录会显示在这里。",
        transit_courier: "{carrier}正在为您配送订单。",
        transit_store:
          "此订单由{seller}自行配送。此方式不提供实时跟踪。",
        scan: "承运商更新",
        cod_paid: "已货到付款",
        delivered: "已送达",
        delivered_note: "已交给收件人",
        picked_up: "已取货",
        picked_up_note: "已在取货点领取",
        returned: "已退回卖家",
        returned_note: "包裹已退回，未送达您手中。",
        canceled: "配送已取消",
        canceled_note: "卖家或承运商已取消此次配送。",
        next_delivery: "配送",
        next_pickup: "取货",
      },

      notifications: {
        confirm_delivery: "您的订单已确认收货。",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "商品正品保证",
      return: "退货",
      return_item: "退货",
      customized: "已定制",
      waiting_confirm: "等待卖家确认此商品",
      returnable_until: "{date} 前可退货",
      return_requested: "已申请退货",
      view_request: "查看申请",
      table: {
        product: "产品名称",
        count: "数量",
        unit_price: "单价",
        total_price: "总价",
        discount: "折扣",
        final_price: "最终价格",
        returned: "已退货",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "退货",
    count_input: "退货件数",
    count_input_message: "您要退回多少件商品？",
    reason_input: "退货原因",
    reason_input_message: "选择退货的原因。",
    note_input: "描述",
    note_input_hint: "说明退货原因..",
    note_input_message:
      "如有需要,请说明退回此商品的原因。",
    media_message:
      "您可以在这里上传产品的图片、音频或视频,以获得更好的产品状态信息支持。选择文件后将自动提交和确认。",
    video: "视频",
    voice: "语音",
    add_action: "提交退货申请",
    notifications: "您的退货申请已成功提交。",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "订单",
    info: {
      title: "已购买的虚拟产品",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "我的个人信息",
    name: "姓名",
    email: "电子邮件",
    tel: "电话",
    identity: "身份验证",
    success_kyc: "已完成身份验证KYC",
    no_kyc: "未认证",
    club: "用户等级",
    subscription: "新闻订阅",
    leave_shop: "退出该店铺并移除所有客户等级",
    leave_shop_action: "退出店铺",
    edit_personal_info: "编辑个人信息",
    leave_dialog: {
      title: "退出店铺",
      message:
        "退出该店铺不会删除您的订单信息和记录。",
      action: "退出",
    },
    notifications: {
      leave_success: "已成功退出店铺",
    },
    club_table: {
      discount: "折扣",
      limit: "额度",
      currency: "货币",
      free_shipping: "免运费",
    },

    my_profile: {
      title: "我的资料",
      subtitle: "这是我在店铺的客户资料信息。",
      edit_action: "编辑资料"
    },
    subscribe_status: {
      subscribed: "我已订阅电子邮件,接收最新消息和促销信息。",
      unsubscribed: "我没有订阅电子邮件,不接收任何消息或促销信息。"
    },
    my_club: {
      subtitle: "我的会员等级及其福利。"
    },
    kyc: {
      subtitle: "这是我的全球身份认证信息。"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "预约定金",
    deposit_preview: {
      now: "现在付定金",
      confirms: "卖家确认",
      manual: "不会自动扣款",
      later: "确认后付款",
      note: "定金将从总额中扣除。请前往订单页面支付尾款。",
      refunds: "定金退款",
      rate: "定金的 {percent}%",
      kept: "卖家保留",
    },
    service_balance: "卖家确认后应付尾款",
    service_cancel_refund: "取消预约时的退款",
    service_no_show_refund: "未到场时的退款",
    service_other_refund: "其他款项将全额退还。",
    service_deposit_separate: "需要支付定金的服务请单独下单。",
    vendor_service_contact_notice: "处理此订单的卖家可以查看您的电子邮箱地址，以及您填写的姓名或电话号码。",
    order_summary: "订单摘要",
    bill_unavailable: "无法计算总金额。",
    retry_bill: "重试",
    title: "购物车",
    total_price: "总金额",
    shipping: "运费",
    free_shipping: "免运费",
    shipping_not_pay: "不包含运费",
    total_discount: "总折扣",
    customer_club: "客户俱乐部会员",
    customer_club_discount: "会员折扣",
    final_price: "最终支付金额",
    lead_time: "备货时间",
    lead_time_unit: "小时",
    receive_time: "首选配送时间",
    select_time: "选择配送时间",
    no_select_time: "尽快配送",
    transportation_type: "运输方式",
    days_input: "配送天数",
    days_input_label: "天",
    days_input_no_data: "至少选择一天",
    time_input: "配送时间",
    time_input_label: "配送于",
    time_input_label_no_data: "选择至少一个时间段",
    support_cod: "支持货到付款",
    not_support_cod: "不支持货到付款！",
    final_confirm_action: "最终订单确认",
    pay_and_complete_action: "立即付款",
    pre_confirm_service: "提交请求",
    cross_selling_discount: "组合优惠",

    errors: {
      no_address: "请选择要配送的地址。",
      no_phone: "输入联系电话以协调收货。",
      select_billing_country: "选择您的帐单国家/地区",
      select_billing_state: "选择您的税务区域",
    },
    same_billing_address: "账单地址同收货地址",
    invoice_recipient: "发票抬头",
    same_billing_address_desc:
      "账单地址与送货地址相同。",
    custom_billing_info: "填写不同账单地址",
    custom_billing_info_desc:
      "您可以输入您的税号并设置不同的帐单地址。",
    basket_empty: "购物车是空的",
    browse_products: "继续购物",
    extra_shipping_count: "您将收到 {count} 个包裹。",
    select_location_error:
      "请在地图上选中收货地址的定位点,以确定准确的收货地址。",

    billing_business_desc: "这是一个带有税号的企业帐户。",
    billing_personal_desc: "这是一个个人帐户。",
    business_vat: {
      enter_details: "填写账单信息",
      street_address: "街道地址",
      number_hint: "进行欧盟增值税验证时，请包含国家前缀。",
      verification_details:
        "验证时，您的增值税号和企业信息将发送至欧盟增值税信息交换系统（VIES）。",
      verify: "验证增值税号",
      complete_details: "请输入注册的企业名称和完整的账单地址以进行验证。",
      verified: "增值税号和企业信息已验证。此订单适用标准税务规则。",
      reverse_charge: "增值税号已验证。此订单中符合条件的商品适用反向征税。",
      invalid: "无法验证该增值税号。请检查号码和国家/地区。将适用标准税务规则。",
      unavailable: "增值税验证暂时不可用。将适用标准税务规则。",
      identity_unconfirmed: "VIES 无法确认这些企业信息。请检查您的注册名称和地址。将适用标准税务规则。",
      not_eligible: "此订单不符合欧盟增值税验证条件。将适用标准税务规则。",
      save_failed: "无法保存您的账单信息更改。",
      retry_save: "重新保存",
    },
    removed_items: {
      title: "未包含在此订单中",
      hint: "您仍可购买购物车中的其他商品。如果您的位置或地址有误，请更正，该商品就会回到购物车。",
    },

    no_billing_title: "无需账单",
    no_billing_desc: "将账单地址留空。",

    can_pay_cod_message:"您可以选择货到付款。",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "件",
    lead_unit: "小时",
    count_input: "数量",
    edit_add_ons: "编辑附加选项",

    price_changed: "价格已变更,新价格：",
    offer: "购买 {count} 件享 {percent}% 折扣",
    offer_free: "免费获得 {count} 件",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "我的地址",
    subtitle:"查看您保存的地址,并轻松添加新地址。",
    new_action: "新地址",
    receiver: "收件人",
    address: "地址",
    building_no: "门牌号",
    building_unit: "单元",
    postcode: "邮政编码",
    tel: "电话",
    description: "备注",

    map: {
      title: "我的地址",
      confirm: "地址登记",
      address_type: "地址",
      receptor_type: "收件人",
    },
    add_dialog: {
      title: "新地址名称",
      message: "输入新地址的标题。",
      address_name_input: "地址（必填）",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "退货申请",
    subtitle:"在这里查看您的退货申请。对于有退货政策的商品,您可以在订单页面提交退货申请。",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "愿望清单",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "我的评论",
    first_post: "首次发布",
    last_edit: "最后编辑",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "我的礼品卡",
    add_action: "添加卡片",
    add_card_dialog: {
      title: "添加礼品卡",
      message:
        "输入卡号和安全码。礼品卡将添加到您的帐户中。",
      card_number_input: "卡号",
      info: "请注意,购买时您可以选择使用礼品卡支付。如果选择此支付方式,金额将从您的充值余额中扣除,直接影响订单总额。",
      add_action: "卡片注册",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "对比产品",
    action_button: "对比",

    /** {@see SComparisonList} **/
    list: {
      no_data: "对比列表中没有添加任何产品。",
      price: "价格",
      type: "类型",
      brand: "品牌",
      warranty: "保修",
      variants_comparison: "比较产品变体",
      spec: "技术规格",
      pros: "优点",
      cons: "缺点",
      user_review: "用户评论",
      rating: "评分",
      rating_count: "评论数量",
      info: "您可以通过发送以下链接与您的朋友分享此产品对比表,或通过保存此链接稍后访问它。",
      copy_action: "复制对比链接",
      check_list: ["是", "有"],
      cross_list: ["否", "无"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "仅原版",
    only_has_discount: "仅折扣商品",
    price_range: "价格范围",
    brands: "品牌",
    main_shop_page: "店铺主页",
    home: "主页",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "亲爱的{user},您已购买此产品。您对此产品的看法如何？",
    notification: {
      title: "恭喜",
      message: "您的评论已被收录。",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "博客",
    add_new_blog: "新博客",
    popular: "受欢迎的",
    topics: "话题",
    suggestions: "建议",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "关于我们",
    terms: "使用条款",
    privacy: "隐私政策",
    contact_us: "联系我们",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "联系我们",
    name: "姓名",
    email: "电子邮件",
    phone: "电话",
    message: "信息",
    notifications: {
      success: "您的留言已发送。",
    },
    submitted_title: "感谢您与我们联系！",
    submitted_message:
      "感谢您抽出时间与我们联系。您的消息已收到,我们的团队目前正在审核。我们将尽快回复,感谢您在此期间的耐心等待。您的兴趣和反馈对我们很重要,我们致力于为您提供最好的支持。",
  },
  store_chat: {
    title: "聊天",
    open_chat: "在线咨询",
    close: "关闭聊天",
    write: "输入消息",
    photo: "添加图片",
    photo_sign_in: "登录后添加图片",
    photo_invalid: "请选择不超过 5 MB 的 PNG、JPEG 或 WebP 图片。",
    photo_label: "图片",
    remove_photo: "移除图片",
    emoji: "表情",
    hello: "{name}，您好！",
    hello_guest: "您好！",
    help: "有什么可以帮您？",
    open: "营业中",
    open_until: "营业中，营业至 {time}",
    closed: "当前已打烊",
    closed_until: "已打烊，{time} 开门",
    back_at: "{time} 恢复服务",
    day_time: "{day} {time}",
    answer_minutes: "通常几分钟内回复",
    answer_hours: "通常 1 小时内回复 | 通常 {count} 小时内回复",
    answer_days: "通常 1 天内回复 | 通常 {count} 天内回复",
    answer_morning: "我们会在早上回复",
    answer_open: "恢复营业后我们会回复您",
    team: "{names} 为您解答 | {names} 为您解答",
    answered: "{name} 回复了您",
    typing: "正在输入…",
    from: "{shop} 的 {name}",
    about: "关于 {name}",
    this_product: "此商品",
    order: "订单 {code}",
    quick: "快速解答",
    conversations: "您的对话",
    sign_in: "登录",
    sign_in_help: "查看您的对话和订单",
    fresh: "新对话",
    start: "发起新对话",
    end: "结束对话",
    ended: "对话已于{day}结束",
    rate: "我们的服务如何？",
    rate_help: "{name} 和团队会看到您的评价。",
    rate_help_team: "我们的团队会看到您的评价。",
    thanks: "谢谢您！",
    rate_1: "很差",
    rate_2: "较差",
    rate_3: "一般",
    rate_4: "不错",
    rate_5: "很棒",
    where: "我们该回复到哪里？",
    where_help: "我们会在这里并通过邮件回复您。",
    name: "您的姓名",
    send_message: "发送消息",
    sent_title: "消息已发送",
    away: "我们现在已打烊。回复也会通过邮件发送给您。",
    away_until: "我们现在已打烊，{time} 开门。回复也会通过邮件发送给您。",
    sent: "已发送",
    not_sent: "未发送",
    retry: "重试",
    copy_code: "复制优惠码",
    off: "优惠",
    use_in_cart: "在购物车中使用",
    used: "已在购物车中使用",
    cart_empty: "请先将商品加入购物车，再使用此优惠码。",
    from_price: "满 {price} 可用",
    up_to: "最高 {price}",
    until: "有效期至 {date}",
    gift_card: "礼品卡",
    gift_added: "已添加到您的账户",
    gift_cards: "查看我的礼品卡",
    in_cart: "已在购物车中",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "付款确认",
      payment_success: "付款已完成。",
      buy_title: "购买",
      pay_by_giftcards: "您的订单已使用礼品卡支付。",
      free_order: "您的订单是免费的。",
      pay_by_cod: "您的订单已选择货到付款方式。",
      pay_by_dir:
        "您的订单已成功添加。现在,您可以通过直接转账支付,然后在订单页面上传付款凭证。",
      pay_title: "付款",
      qr_code_payment: "已生成付款二维码地址。",
      connecting_to_online_gateway: "正在连接到在线支付网关。",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "距离开始还有",
    title_between_start_end: "距离结束还有",
    title_after_end: "已结束",
    title_no_start_end: "无时间段！",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "每个订单可以收到一份礼物。",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "选择优惠券",
    coupon_code: "优惠券代码",
    add_coupon: "添加优惠券",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "牛油果表单未启用！",
    last_update: "最后更新：",
    step1:
      "1. 输入您要订购的产品名称和详细信息,然后单击添加按钮。",
    title_plc: "输入产品名称。",
    description_plc: "你有更多的产品描述吗？",
    link_plc: "你有产品的链接吗？",
    image: "产品图片",
    image_msg: "如果需要,您可以发送产品图片。",
    add_item: "添加商品",
    items_list: "已请求产品列表",
    currency_msg: "您可以用此货币支付该订单的金额。",
    step2:
      "2. 添加所有想要的商品后,点击订单审核请求按钮。在此阶段,我们将审核订单并告知您价格。点击该链接,您将能够查看价格并获取付款链接。",
    order_action: "订单登记",
    show_all: "显示所有",
    show_accepted: "显示已确认的商品",
    last_orders: "您最近的订单列表",
    pending_status: "审查中",
    check_now: "查看订单",
    add_new_order: "创建新订单",
    pay_online: "在线支付",
    pricing_not_completed_message:
      "您的订单正在审核中。订单审核和定价后,您将能支付该订单。",

    select_address_message:
      "请输入您的地址,然后您就可以提交订单了。",

    delete_item_dialog: {
      title: "从购物车中删除商品",
      message: "您确定要将此商品从购物车中删除吗？",
      action: "是的,删除",
    },

    notifications: {
      order_success: "您的订单已成功提交。",
      delete_success: "商品已删除。",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "订单创建",
    message:
      "通过扫描产品代码创建您要购买的产品列表。",

    currency_msg: "您想要使用支付的货币。",
    order_action: "支付",
    add_new_order: "新订单",
    continue_order: "继续订购",

    delete_item_dialog: {
      title: "从购物车中删除商品",
      message: "您想从购物车中删除此商品吗？",
      action: "是的,删除",
    },
    notifications: {
      order_success: "您的订单已成功提交。",
      delete_success: "商品已删除。",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "上传付款凭证图片。",
    upload_payment_receipt_done:
      "✔ 您已经上传凭证图片,等待我们的审核。如果需要更改,可以将之前的图片替换为新图片。",
    public_form_title: "汇款账户信息",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "待办事项清单",
      message: "已包含在所购服务包中的任务列表。",
    },
    booking: {
      title: "预订/预约",
      message: "由我选择的接受服务的时间范围。",

      selected_checkin: "客户选择的入住日期",
      selected_checkout: "客户选择的退房日期",
      change_days_question:
        "您需要修改入住时间段吗？",
      show_calendar: "显示订单日历",
    },
    pricing: {
      title: "价格",
      message: "您对这项服务收取多少费用？",
    },
    subscription: {
      title: "订阅",
      message:
        "您可以按日选择订阅周期。如果您想更改已输入的默认值,请通知买家。",
      duration: "订阅期",
    },
    charge: {
      title: "收费",
      message:
        "您已为此项目指定费用。您可以更改费用金额。",
      charge: "收费",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "正在检查访问权限...",
    no_access_message:
      "很遗憾,您无权访问我们的商店。<br/>请联系我们。",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "分享订单",
    title: "与他人共享此订单。",
    message:
      "这是一个安全的链接,请仅与您认识的人分享。拥有此链接的任何人都可以复制您的订单并查看所选地址。它将包含您当前购物车的信息。",
    valid_period: "此链接将在 48 小时后失效。",
    import_order_action: "导入订单",
    retrieve_dialog_title: "检索外部订单",
    address_included: "分享购物车商品 + 地址",
    address_excluded: "仅分享购物车商品",
    shared_cart_title: "分享给您的购物车",
    shared_cart_help: "查看这些商品，准备好后即可加入购物车。",
    shared_cart_quantity: "数量：{count}",
    shared_cart_action: "加入我的购物车",
    shared_cart_added: "商品已加入您的购物车",
    shared_cart_add_failed: "无法添加商品，请重试。",
    shared_cart_unavailable: "此购物车链接不可用。请让商店重新发送链接。",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "价格",
    inventory: "库存",
    discount: "折扣",
  },

  rating: {
    product_rating_message:
      "此产品的评分为 {rate} 星（满分 5 星）,共有 {rate_count} 人评分。",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "发现更多！",
      same_tags_subtitle: "查找更多相似的相关商品。",
      same_category_subtitle: "在此分类中查找更多商品。",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "与 {product} 一起购买",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "查看{vendor} 的商店",
  },

  login: {
    welcome: "欢迎",
  },


};
