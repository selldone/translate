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
    buy_in_store: "Mua tại cửa hàng",
    buy_handoff: "Tiếp tục đến cửa hàng để hoàn tất mua hàng.",
    open_image: "Mở hình ảnh sản phẩm",
    select_media: "Chọn ảnh/video {number}",
    previous_media: "Ảnh/video trước",
    next_media: "Ảnh/video tiếp theo",
    price_unavailable: "Chưa có giá",
    price_unavailable_help: "Hiện chưa có giá cho lựa chọn này. Hãy mở cửa hàng để xem giá hiện tại.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Rất tệ", "Tệ", "Bình thường", "Tốt", "Xuất sắc"],

  /** @see SFooterSection **/
  footer: {
    map: "Bản đồ",
    email: "E-mail",
    phone: "Điện thoại",
    address: "Địa chỉ nhà",

    copyright:
      "Việc sử dụng nội dung chỉ cho mục đích phi thương mại và có tham chiếu đến nguồn (liên kết với {shop_title}). Mọi quyền được bảo lưu cho {shop_title}.",
    powered_by: "Được cung cấp bởi",
    privacy: "Chính sách bảo mật",
    term_of_use: "Điều khoản sử dụng",
    shop_app_setting: "Cài đặt cửa hàng & GDPR",

    dialog_setting: {
      title: "Cài đặt ứng dụng mua sắm",
      app_list: "Danh sách các ứng dụng",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Bán hết",
    review_unit: "Xét lại",
    not_original: "Không phải bản gốc",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Lọc",
    native: {
      title: "Đăng nhập ứng dụng",
      message:
        "Ứng dụng này yêu cầu quyền truy cập vào thông tin tài khoản cửa hàng của bạn. Điều này bao gồm quyền truy cập vào tên, số liên lạc, địa chỉ, thư điện tử, lịch sử đơn hàng, đặt hàng và đăng bình luận trên cửa hàng này.",
      message_bold:
        "Đảm bảo sử dụng ứng dụng cửa hàng chính thức để vào cửa hàng này.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sắp xếp theo",
    title_small: "Sắp xếp theo ..",
    nothing: "Không",
    most_views: "Hầu hết các lượt xem",
    most_likes: "Phổ biến nhất",
    most_recent: "Mới nhất",
    most_sell: "Bán chạy nhất",
    cheapest: "Rẻ nhất",
    most_expensive: "Đắt nhất",
    only_available: "Có sẵn",
    view_mode: {
      normal: "Bình thường",
      grid: "Lưới điện",
      list: "Danh sách",
      insta: "Chế độ Instagram",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Giả mạo",
    action: "Bán đấu giá",
    compare_limit: "Giới hạn 10 mặt hàng",
    compare_add: "thêm vào để so sánh",
    compare_be_in_list: "Trong danh sách so sánh",

    type: "Gõ phím",
    brand: "Nhãn hiệu",
    category: "Danh mục",
    discount: "Chiết khấu",
    track_price: "Theo dõi giá",
    waiting_for_auction: "Chờ đợi cuộc đấu giá?",
    inform_auction: "Cho tôi biết về đấu giá",
    return_in_days: "{days} Days Bảo hành Trả lại",
    support24h7: "Hỗ trợ 24 giờ 7 ngày",
    support_normal: "Hỗ trợ giờ làm việc",
    original_guarantee: "Đảm bảo ban đầu",
    cod_payment: "Hỗ trợ tiền mặt khi giao hàng",

    pros: "Ưu điểm",
    cons: "Nhược điểm",

    external_link: "Đọc thêm",
    notifications: {
      congratulation: "Xin chúc mừng",
      waiting_list_add_success:
        "Chúng tôi sẽ thông báo cho bạn khi sản phẩm này được bán đấu giá.",
      waiting_list_delete_success: "Bạn đã thoát khỏi danh sách chờ đấu giá.",
    },

    offer_message: "Mua {min_quantity} Được giảm giá {percent}% cho những mặt hàng này",
    up_to: "Lên đến {per_order} x mỗi đơn đặt hàng",
    get_free: "DÙNG MIỄN PHÍ",
    get_off: "ĐƯỢC GIẢM GIÁ {percent}%",
    select_a_vendor_message: "Vui lòng chọn một nhà cung cấp.",
    product_description_header: "Giới thiệu {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Số lượng tính phí · {count} {unit}",
    estimated_total: "Tổng tạm tính",
    enter_area: "Nhập chiều rộng và chiều dài",
    enter_volume: "Nhập chiều rộng, chiều dài và chiều cao",
    check_dimensions: "Kiểm tra các kích thước được đánh dấu",
    minimum_size: "Mức tính phí tối thiểu · {count} {unit}",
    invalid_dimension: "Nhập {range} {unit}",
    min_dimension: "Tối thiểu {min} {unit}",
    max_dimension: "Tối đa {max} {unit}",
    size_unavailable: "Kích thước này vượt quá số lượng hiện có. Hãy kiểm tra lại kích thước.",
    update_size: "Cập nhật kích thước trong giỏ hàng",
    waiting_for_availability: "Đang chờ sẵn sàng",
    inform_me_when_available: "Chờ đợi điều này?",
    pay_buy: "Thanh toán & Mua hàng",
    quantity: "Đếm",
    quantity_in_basket: "Các mặt hàng trong giỏ hàng",
    count_unit: "cái",
    remove: "Tẩy",
    add_to_basket: "Thêm vào giỏ hàng",
    buy: "Mua",
    subscribe_now: "Theo dõi ngay",
    unsubscribe: "hủy đăng ký",
    select_a_subscription_plan: "Chọn một kế hoạch đầu tiên!",
    manage_subscriptions: "Quản lý các mục đăng kí",
    notifications: {
      inform_add_success: "Chúng tôi sẽ cho bạn biết khi có sẵn.",
      inform_remove_success: "Bạn đã bị loại khỏi danh sách chờ.",
    },
    zip_pin_input: "Mã bưu chính / PIN",
    zip_pin_not_available_msg: "Không khả dụng tại khu vực này!",
    zip_pin_placeholder: "Chọn mã bưu chính/PIN...",
    sales_location: "Bạn mua hàng từ đâu?",
    sales_location_country: "Quốc gia",
    sales_location_state: "Tỉnh/bang hoặc khu vực",
    sales_location_postal: "Mã bưu chính",
    sales_location_use: "Dùng vị trí này",
    sales_location_saved: "Đã chọn vị trí",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Xét lại",
    spec: "Thông số",
    comments: "Bình luận",
    price: "Giá",
    rate: "Tỷ lệ",
    comment: "Nhận xét",
    warranty: "Sự bảo đảm",
    return_policy: "Chính sách hoàn trả",
    guide: "Hướng dẫn",
    shipping: "Đang chuyển hàng",
    related_products_title: "Những sảm phẩm tương tự",
    related_categories_title: "Khám phá trong bộ sưu tập",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Lịch sử đơn hàng",
      profile: "Thông tin của tôi",
      favorites: "Các mặt hàng yêu thích",
      gift_cards: "Thẻ quà tặng",
      return_requests: "Đơn hàng đã trả lại",
      basket: "Giỏ hàng",
    },
    user_menu: {
      my_shops: "Cửa hàng của tôi",
      go_to_admin: "Quản lý {shop_name}",
      exit_from: "Đăng xuất {shop_name}",
      logout_failed: "Không thể đăng xuất. Vui lòng thử lại.",
      chips: "{chips} Chip",
    },
    login_to_shop: "Đăng nhập vào cửa hàng",
    login_to_shop_short: "đăng nhập",
    item_in_basket_message: "{count} Mặt hàng này có trong giỏ hàng của bạn.",
    search_title: "Tìm kiếm trong cửa hàng {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Xe đẩy",
    basket_is_empty: "Giỏ của bạn trống trơn.",
    total_price: "Toàn bộ",
    view_basket: "Giỏ hàng của bạn",
    more: "Hơn ...",
    accept_and_pay: "Thủ tục thanh toán",
    items: "Vật phẩm)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Từ chối",
    table: {
      code: "Mã đặt hàng",
      reserved: "Ngày tháng",
      delivery_state: "Tình trạng giao hàng",
      price: "Tổng giá",
      status: "Tình trạng thanh toán",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Mã đặt hàng",
      items: "vật phẩm",
      reserved: "Ngày tháng",
      delivery_state: "Tình trạng gần đây nhất",
      price: "Tổng giá",
      status: "Tình trạng thanh toán",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Thẻ quà tặng",
      comments: "Bình luận",
      favorites: "Yêu thích",
      return_requests: "Lợi nhuận",
      addresses: "Địa chỉ",
      profile: "Hồ sơ",
      orders: "Đơn hàng",
      wallets: "Ví",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Ví của tôi",
    subtitle: "Nếu đủ điều kiện và chương trình hoàn tiền đang hoạt động, một phần đơn hàng của bạn sẽ được ghi có vào ví. Bạn có thể dùng số tiền này cho lần mua tiếp theo."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Số dư ví của tôi",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Gọi món",

    hero: {
      placed: "Đặt ngày {date}",
      items: "{count} sản phẩm | {count} sản phẩm",
      track: "Theo dõi kiện hàng",
      cancel_countdown: "Thời gian còn lại trước khi đơn hàng bị hủy:",
      pay: { title: "Hoàn tất thanh toán", lead: "Đơn hàng của bạn đã được lưu. Hãy thanh toán ngay để chúng tôi gửi đơn đến người bán." },
      review: { title: "Đã nhận đơn hàng", lead: "Người bán đang xem xét đơn hàng và sẽ sớm xác nhận." },
      confirmed: { title: "Đơn hàng đã được xác nhận", lead: "Người bán đã xác nhận đơn hàng và sẽ bắt đầu chuẩn bị." },
      preparing: { title: "Đơn hàng đang được chuẩn bị", lead: "Người bán đang chuẩn bị đơn hàng của bạn." },
      sent: { title: "Đang trên đường giao đến bạn", lead: "Đơn hàng đã được gửi đi. Theo dõi bằng thông tin vận chuyển bên dưới." },
      pickup: { title: "Sẵn sàng để nhận", lead: "Đơn hàng đang chờ bạn tại điểm nhận hàng." },
      pickup_action: "Chi tiết nhận hàng",
      delivered: {
        title: "Đã giao hàng",
        lead: "Đơn hàng đã hoàn tất. Cảm ơn bạn đã mua hàng.",
        lead_dated: "Đơn hàng đã được giao vào {date}.",
        lead_return: "Các sản phẩm đủ điều kiện có thể được trả lại đến {date}.",
      },
      cancelled: { title: "Đơn hàng đã bị hủy", lead: "Đơn hàng này đã bị hủy." },
    },

    credit_notes: {
      title: "Phiếu hoàn tiền",
      invoice: "Hóa đơn gốc",
      issued: "Ngày phát hành: {date}",
      full: "Hoàn tiền toàn bộ",
      partial: "Hoàn tiền một phần",
      preview: "Xem PDF",
      preview_named: "Xem PDF của phiếu hoàn tiền {number}",
      download: "Tải PDF",
      download_named: "Tải PDF của phiếu hoàn tiền {number}",
      unavailable: "Không thể tải phiếu hoàn tiền.",
      denied: "Không thể xem phiếu hoàn tiền với quyền truy cập đơn hàng này.",
      pdf_unavailable: "Không thể mở tệp PDF này. Hãy thử lại.",
      retry: "Thử lại",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Sự chi trả",
      payment_waiting: "Đang chờ thanh toán",
      payment_completed: "Trả",
      table: {
        title: "Tiêu đề",
        amount: "Số lượng",
        description: "Sự miêu tả",
      },
      total_payment: "Số tiền đã trả",
      discount: "Chiết khấu",
      discount_code: "Mã giảm giá",
      delivery_fee: "Giá vận chuyển",
      delivery_fee_after: "Không trả tiền giao hàng",

      total_price: "Tổng giá các mặt hàng",
      total_items_discount: "Giảm giá mặt hàng",
      total_price_after_offers: "Tổng sau khi áp dụng ưu đãi",
      total_order_price_before_tax: "Tổng giá trước thuế",

      buyer_payment: "Số tiền thanh toán của người mua",

      payment_is_in_require_capture_message:
        "Chúng tôi đã nhận khoản thanh toán của bạn nhưng khoản đó chưa được ghi nhận.",
      settle_the_earlier_bill_first: "Vui lòng thanh toán hóa đơn trước đó trước!",
      total: "Tổng cộng",
      invoice_pdf: "Tải hóa đơn (PDF)",
      details: "Chi tiết thanh toán",
      subscribed: "Gói đăng ký đang hoạt động",
      unsubscribed: "Đã hủy gói đăng ký",
      not_paid_yet: "Chưa thanh toán",
      cash_review_pending: "Đang kiểm tra khoản thanh toán bằng tiền mặt",
      by_subscription: "Thanh toán theo gói đăng ký",
      portal: "Quản lý gói đăng ký",
      portal_note: "Lịch sử thanh toán, gói hiện tại và phương thức thanh toán đã lưu.",
    },
    billing: {
      title: "Thông tin xuất hóa đơn",
      tax_id: "Mã số thuế",
    },
    chat: {
      empty: "Có câu hỏi về đơn hàng này? Hãy nhắn cho người bán tại đây.",
      placeholder: "Viết tin nhắn cho người bán",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Khách hàng không đến",
      your_timezone: "Múi giờ của bạn",
      provider_time: "Giờ của nhà cung cấp",
      add_to_calendar: "Thêm vào lịch",
      appointment_reminder: "Gửi email cho tôi một giờ trước cuộc hẹn",
      title: "Tiến độ dịch vụ",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Yêu cầu trả hàng",
    },
    files: {
      scan_note: "Hãy quét các tệp đã tải xuống bằng phần mềm diệt virus trước khi mở.",
      count: "{count} tệp | {count} tệp",
      contact: "Liên hệ cửa hàng",
      paused: "Lượt tải xuống đang tạm dừng.",
      paused_until: "Lượt tải xuống tạm dừng đến {date}.",
      paused_note: "Tệp của bạn vẫn an toàn và đơn hàng vẫn ở trong tài khoản của bạn. Hãy liên hệ cửa hàng.",
      paused_until_note: "Cửa hàng hiện đã dùng hết lượt tải xuống. Tệp của bạn vẫn an toàn và đơn hàng vẫn ở trong tài khoản của bạn. Hãy liên hệ cửa hàng nếu bạn cần tệp sớm hơn.",
      paused_list_note: "Hãy liên hệ cửa hàng nếu bạn cần tệp sớm hơn.",
      gone: "Tệp này không còn nữa.",
      gone_note: "Hãy liên hệ cửa hàng. Đơn hàng và biên nhận vẫn ở trong tài khoản của bạn.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Rút lại đơn hàng",
      withdrawn: "Đơn hàng này đã được rút lại.",
      until: "Bạn có thể rút lại đơn hàng này đến {date}.",
      expired: "Thời hạn rút lại đơn hàng này đã hết.",
      expired_on: "Thời hạn rút lại đơn hàng này đã kết thúc vào {date}.",
      no_auto_refund:
        "Phương thức thanh toán này không hỗ trợ hoàn tiền tự động. Vui lòng liên hệ người bán.",
      action: "Rút lại đơn hàng",
      confirm_title: "Xác nhận rút lại đơn hàng",
      confirm_message:
        "Thao tác này sẽ yêu cầu hoàn tiền tự động toàn bộ số tiền đã thanh toán. Nếu đơn hàng chưa được gửi đi, đơn sẽ tự động bị hủy.",
      confirm_check:
        "Tôi xác nhận muốn rút lại đơn hàng này và yêu cầu hoàn tiền toàn bộ.",
      confirm_action: "Xác nhận rút lại",
      submitted: "Đã gửi yêu cầu rút lại đơn hàng.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Vận chuyển",
      subtitle: "Thông tin người mua",
      confirm_received_action: "Xác nhận biên nhận sản phẩm",
      confirm_received_info:
        "Nhấp vào nút xác nhận nếu bạn nhận được đơn đặt hàng. Nếu cần, bạn sẽ có thể gửi thư giới thiệu nếu bạn nhận được xác nhận.",
      confirm_title: "Bạn đã nhận được hàng chưa?",
      confirm_pickup_title: "Bạn đã nhận hàng tại điểm nhận chưa?",
      confirm_auto: "Nếu không, đơn hàng sẽ tự động hoàn tất {when}.",
      Recipient: "Người nhận",
      bill: "Hóa đơn",
      name: "Tên",
      tel: "Điện thoại",
      email: "E-mail",
      country: "Quốc gia",
      state: "Trạng thái",
      city: "Thành phố",
      address: "Địa chỉ nhà",
      building_no: "Số tòa nhà",
      unit_no: "Số đơn vị",
      postal_code: "Mã bưu điện",
      description: "Sự miêu tả",
      order_delivered: "Đơn đặt hàng đã được giao.",
      delivery_time: "Thời gian giao hàng",
      tracking_code: "Mã theo dõi",
      tracking_url: "URL theo dõi",
      copy: "Sao chép",
      copied: "Đã sao chép",
      track_carrier: "Theo dõi trên trang của hãng vận chuyển",
      delivered_on: "Đã giao vào {date}.",
      picked_up_on: "Đã nhận hàng vào {date}.",
      cancelled_before_ship:
        "Đơn hàng này đã bị hủy trước khi gửi đi. Sẽ không có hàng nào được giao.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Cập nhật vận chuyển",
        pickup_title: "Cập nhật nhận hàng",
        carrier: "Vận chuyển bởi",
        service: "Dịch vụ vận chuyển",
        courier: "Nhân viên giao hàng của cửa hàng",
        store: "Cửa hàng tự giao",
        call_courier: "Gọi nhân viên giao hàng",
        waiting: "Thông tin theo dõi sẽ hiển thị tại đây khi đơn hàng được gửi đi.",
        waiting_pickup:
          "Bạn sẽ thấy thông báo tại đây khi đơn hàng sẵn sàng để nhận.",
        placed: "Đã đặt hàng",
        scheduled: "Đã hẹn hãng vận chuyển đến lấy hàng",
        sent_service: "Đã bàn giao cho {carrier}",
        sent_courier: "Đã bàn giao cho nhân viên giao hàng",
        sent_store: "Đã được {seller} gửi đi",
        ready: "Sẵn sàng để nhận",
        ready_note: "Đơn hàng đang chờ bạn tại điểm nhận hàng.",
        transit: "Đang vận chuyển",
        transit_service:
          "{carrier} đang vận chuyển kiện hàng của bạn. Các lần quét mới của hãng sẽ hiển thị tại đây.",
        transit_courier: "{carrier} đang trên đường giao đơn hàng cho bạn.",
        transit_store:
          "{seller} tự giao đơn hàng này. Phương thức này không có theo dõi trực tiếp.",
        scan: "Cập nhật từ hãng vận chuyển",
        cod_paid: "Đã thu tiền khi giao hàng",
        delivered: "Đã giao hàng",
        delivered_note: "Đã giao cho người nhận",
        picked_up: "Đã nhận hàng",
        picked_up_note: "Đã nhận tại điểm nhận hàng",
        returned: "Đã hoàn về người bán",
        returned_note: "Kiện hàng đã bị gửi trả lại và không đến tay bạn.",
        canceled: "Đã hủy vận chuyển",
        canceled_note: "Người bán hoặc hãng vận chuyển đã hủy lô hàng này.",
        next_delivery: "Giao hàng",
        next_pickup: "Nhận hàng",
      },

      notifications: {
        confirm_delivery: "Đơn đặt hàng của bạn đã được xác nhận.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Đảm bảo tính nguyên bản của hàng hóa",
      return: "Trở về",
      return_item: "Trả hàng",
      customized: "Đã tùy chỉnh",
      waiting_confirm: "Đang chờ người bán xác nhận sản phẩm này",
      returnable_until: "Có thể trả hàng đến {date}",
      return_requested: "Đã yêu cầu trả hàng",
      view_request: "Xem yêu cầu",
      table: {
        product: "tên sản phẩm",
        count: "Đếm",
        unit_price: "Đơn giá",
        total_price: "Tổng giá",
        discount: "Chiết khấu",
        final_price: "Giá niêm yết",
        returned: "Trả lại",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Trở về",
    count_input: "Số lượng hàng trả lại",
    count_input_message: "Bạn trả lại bao nhiêu mặt hàng?",
    reason_input: "Lý do cho sự trở lại",
    reason_input_message: "Chọn lý do trả lại mặt hàng này.",
    note_input: "Sự miêu tả",
    note_input_hint: "Mô tả lý do trả lại ..",
    note_input_message:
      "Mô tả lý do trả lại mặt hàng này nếu cần.",
    media_message:
      "Bạn có thể đăng tải hình ảnh, âm thanh hoặc đoạn phim của sản phẩm tại đây để được hỗ trợ tốt hơn về thông tin tình trạng sản phẩm. Chọn tệp sẽ tự động gửi và xác nhận.",
    video: "Đoạn phim",
    voice: "Tiếng nói",
    add_action: "Gửi yêu cầu trả lại",
    notifications: "Yêu cầu trả lại của bạn đã được đăng ký thành công.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Gọi món",
    info: {
      title: "Sản phẩm ảo đã mua",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Thông tin cá nhân của tôi",
    name: "Tên",
    email: "E-mail",
    tel: "ĐT",
    identity: "Xác thực",
    success_kyc: "KYC đã xác minh",
    no_kyc: "Không có KYC",
    club: "Cấp độ người dùng",
    subscription: "Đăng ký tin tức",
    leave_shop: "Rời khỏi cửa hàng này và xóa tất cả cấp độ khách hàng",
    leave_shop_action: "Rời khỏi cửa hàng",
    edit_personal_info: "Chỉnh sửa thông tin cá nhân",
    leave_dialog: {
      title: "Rời khỏi cửa hàng",
      message:
        "Việc hủy đăng ký cửa hàng này sẽ không xóa thông tin và hồ sơ đặt hàng của bạn.",
      action: "Rời bỏ",
    },
    notifications: {
      leave_success: "Rời khỏi cửa hàng",
    },
    club_table: {
      discount: "Chiết khấu",
      limit: "Giới hạn",
      currency: "Tiền tệ",
      free_shipping: "Miễn phí vận chuyển",
    },

    my_profile: {
      title: "Hồ sơ của tôi",
      subtitle: "Đây là thông tin hồ sơ khách hàng của tôi tại cửa hàng.",
      edit_action: "Chỉnh sửa hồ sơ"
    },
    subscribe_status: {
      subscribed: "Tôi đã đăng ký nhận tin tức mới nhất và khuyến mãi qua thư điện tử.",
      unsubscribed: "Tôi chưa đăng ký nhận bất kỳ tin tức hoặc khuyến mãi nào qua thư điện tử."
    },
    my_club: {
      subtitle: "Cấp độ câu lạc bộ của tôi và các quyền lợi."
    },
    kyc: {
      subtitle: "Đây là thông tin định danh toàn cầu của tôi."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Tiền đặt cọc giữ chỗ",
    deposit_preview: {
      now: "Đặt cọc ngay",
      confirms: "Người bán xác nhận",
      manual: "Không tự động trừ tiền",
      later: "Thanh toán sau khi xác nhận",
      note: "Tiền cọc được trừ vào tổng tiền. Bạn thanh toán phần còn lại trên trang đơn hàng.",
      refunds: "Hoàn tiền cọc",
      rate: "{percent}% tiền cọc của bạn",
      kept: "Người bán giữ lại",
    },
    service_balance: "Số tiền còn lại sau khi người bán xác nhận",
    service_cancel_refund: "Hoàn tiền nếu bạn hủy",
    service_no_show_refund: "Hoàn tiền nếu bạn không đến",
    service_other_refund: "Tất cả các khoản thanh toán khác đều được hoàn lại đầy đủ.",
    service_deposit_separate: "Vui lòng đặt riêng các dịch vụ yêu cầu đặt cọc.",
    vendor_service_contact_notice: "Người bán xử lý đơn hàng này có thể xem địa chỉ email và tên hoặc số điện thoại bạn nhập.",
    order_summary: "Tóm tắt đơn hàng",
    bill_unavailable: "Không thể tính tổng tiền của bạn.",
    retry_bill: "Thử lại",
    title: "Giỏ hàng",
    total_price: "Tổng cộng",
    shipping: "Giá vận chuyển",
    free_shipping: "Miễn phí vận chuyển",
    shipping_not_pay: "Không bao gồm",
    total_discount: "Tổng khấu trừ",
    customer_club: "Thành viên Câu lạc bộ Khách hàng",
    customer_club_discount: "Giảm giá thành viên",
    final_price: "Lần trả cuối cùng",
    lead_time: "Thời gian chuẩn bị",
    lead_time_unit: "Giờ",
    receive_time: "Thời gian giao hàng ưu tiên",
    select_time: "Chọn thời gian giao hàng",
    no_select_time: "Sớm nhất có thể",
    transportation_type: "Loại hình vận chuyển",
    days_input: "Ngày giao hàng",
    days_input_label: "Ngày",
    days_input_no_data: "Chọn ít nhất một ngày",
    time_input: "Thời gian giao hàng",
    time_input_label: "Giao hàng tại",
    time_input_label_no_data: "Chọn ít nhất một khoảng thời gian",
    support_cod: "thanh toán khi giao hàng",
    not_support_cod: "Không thể thanh toán tại địa phương!",
    final_confirm_action: "Xác nhận đơn hàng cuối cùng",
    pay_and_complete_action: "Trả tiền ngay",
    pre_confirm_service: "Gửi lời đề nghị",
    cross_selling_discount: "Giảm giá bộ sưu tập",

    errors: {
      no_address: "Chọn địa chỉ bạn muốn đơn hàng của bạn được chuyển đến.",
      no_phone: "Nhập số điện thoại liên hệ để phối hợp nhận hàng.",
      select_billing_country: "Chọn quốc gia thanh toán của bạn",
      select_billing_state: "Chọn khu vực thuế của bạn",
    },
    same_billing_address: "Thông tin thanh toán giống như thông tin người nhận",
    invoice_recipient: "Người nhận hóa đơn",
    same_billing_address_desc:
      "Địa chỉ thanh toán giống như địa chỉ giao hàng.",
    custom_billing_info: "Thông tin thanh toán khác nhau",
    custom_billing_info_desc:
      "Bạn có thể nhập mã số THUẾ của mình và đặt một địa chỉ khác để thanh toán.",
    basket_empty: "Giỏ trống",
    browse_products: "Tiếp tục mua sắm",
    extra_shipping_count: "Bạn sẽ nhận được {count} gói.",
    select_location_error:
      "Tìm nơi nhận lô hàng trên bản đồ và bấm vào chỉ số ở giữa bản đồ để xác định chính xác địa chỉ người nhận.",

    billing_business_desc: "Đó là tài khoản doanh nghiệp có mã số thuế.",
    billing_personal_desc: "Đó là một tài khoản cá nhân.",
    business_vat: {
      enter_details: "Nhập thông tin xuất hóa đơn",
      street_address: "Số nhà, tên đường",
      number_hint: "Để xác minh thuế GTGT EU, hãy nhập kèm tiền tố quốc gia.",
      verification_details:
        "Khi xác minh, mã số thuế GTGT và thông tin doanh nghiệp của bạn sẽ được gửi đến Hệ thống trao đổi thông tin thuế GTGT của EU (VIES).",
      verify: "Xác minh mã số thuế GTGT",
      complete_details: "Nhập tên doanh nghiệp đã đăng ký và địa chỉ xuất hóa đơn đầy đủ để xác minh.",
      verified: "Đã xác minh mã số thuế GTGT và thông tin doanh nghiệp. Đơn hàng này áp dụng quy định thuế tiêu chuẩn.",
      reverse_charge: "Đã xác minh mã số thuế GTGT. Cơ chế thuế đảo ngược (reverse charge) áp dụng cho các sản phẩm đủ điều kiện trong đơn hàng này.",
      invalid: "Không thể xác thực mã số thuế GTGT. Hãy kiểm tra lại mã số và quốc gia. Áp dụng quy định thuế tiêu chuẩn.",
      unavailable: "Tính năng xác minh thuế GTGT tạm thời không khả dụng. Áp dụng quy định thuế tiêu chuẩn.",
      identity_unconfirmed: "VIES không thể xác nhận thông tin doanh nghiệp này. Hãy kiểm tra tên và địa chỉ đã đăng ký. Áp dụng quy định thuế tiêu chuẩn.",
      not_eligible: "Đơn hàng này không đủ điều kiện xác minh thuế GTGT EU. Áp dụng quy định thuế tiêu chuẩn.",
      save_failed: "Không thể lưu các thay đổi thông tin xuất hóa đơn.",
      retry_save: "Thử lưu lại",
    },
    removed_items: {
      title: "Không có trong đơn hàng này",
      hint: "Bạn vẫn có thể mua các sản phẩm còn lại trong giỏ hàng. Nếu vị trí hoặc địa chỉ của bạn chưa đúng, hãy sửa lại và sản phẩm sẽ trở lại giỏ hàng.",
    },

    no_billing_title: "không thanh toán",
    no_billing_desc: "Để trống địa chỉ thanh toán.",

    can_pay_cod_message:"Bạn có thể thanh toán đơn hàng này bằng tiền mặt khi nhận hàng.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "cái",
    lead_unit: "Giờ",
    count_input: "Đếm",
    edit_add_ons: "Chỉnh sửa tùy chọn thêm",

    price_changed: "Giá đã thay đổi. giá mới:",
    offer: "Được giảm {count} x mặt hàng xuống {percent}%",
    offer_free: "Nhận {count} x miễn phí",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Địa chỉ của tôi",
    subtitle:"Xem các địa chỉ đã lưu tại đây và dễ dàng thêm địa chỉ mới.",
    new_action: "Địa chỉ mới",
    receiver: "Người nhận",
    address: "Địa chỉ nhà",
    building_no: "biển số xe",
    building_unit: "đơn vị",
    postcode: "Mã bưu điện",
    tel: "ĐT",
    description: "Ghi chú",

    map: {
      title: "Địa chỉ của tôi",
      confirm: "Đăng ký địa chỉ",
      address_type: "Địa chỉ nhà",
      receptor_type: "Người nhận",
    },
    add_dialog: {
      title: "Tên địa chỉ mới",
      message: "Nhập tiêu đề cho một địa chỉ mới.",
      address_name_input: "Địa chỉ (bắt buộc)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Yêu cầu trả lại",
    subtitle:"Xem các yêu cầu trả hàng của bạn tại đây. Với các mặt hàng có chính sách trả hàng, bạn có thể gửi yêu cầu trả hàng trên trang đơn hàng.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Danh sách yêu thích",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Những bình luận của tôi",
    first_post: "Bài viết đầu tiên",
    last_edit: "Lần chỉnh sửa cuối cùng",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Thẻ quà tặng của tôi",
    add_action: "Thêm thẻ",
    add_card_dialog: {
      title: "Thêm thẻ quà tặng",
      message:
        "Nhập số thẻ và mã bảo mật. Một thẻ quà tặng sẽ được thêm vào tài khoản của bạn.",
      card_number_input: "Số thẻ",
      info: "Lưu ý: Khi mua hàng từ cửa hàng, bạn sẽ được hiển thị tùy chọn thanh toán bằng thẻ quà tặng. Bằng cách chọn tùy chọn này, số dư nạp tiền của bạn sẽ được trừ vào số tiền đặt hàng.",
      add_action: "Đăng ký thẻ",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "So sánh sản phẩm",
    action_button: "So sánh",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Không có sản phẩm nào được thêm vào danh sách so sánh.",
      price: "Giá",
      type: "Gõ phím",
      brand: "Nhãn hiệu",
      warranty: "Sự bảo đảm",
      variants_comparison: "So sánh các biến thể sản phẩm",
      spec: "Thông số kỹ thuật",
      pros: "Ưu điểm",
      cons: "Nhược điểm",
      user_review: "Ý kiến người sử dụng",
      rating: "Xếp hạng",
      rating_count: "Số lượt đánh giá",
      info: "Bạn có thể chia sẻ bảng so sánh sản phẩm này với bạn bè bằng cách gửi link sau, hoặc truy cập sau bằng cách lưu link này.",
      copy_action: "Sao chép liên kết so sánh",
      check_list: ["Đúng", "Có"],
      cross_list: ["Không", "Chưa"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Chỉ bản gốc",
    only_has_discount: "Chỉ giảm giá",
    price_range: "Phạm vi giá",
    brands: "Nhãn hiệu",
    main_shop_page: "Trang chính của cửa hàng",
    home: "Nhà",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Kính gửi {user}, Bạn đã mua sản phẩm này. Bạn nghĩ như thế nào về sản phẩm này?",
    notification: {
      title: "Chúc mừng",
      message: "Bình luận của bạn đã được ghi lại.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Bài viết",
    add_new_blog: "Bài viết mới",
    popular: "Phổ biến",
    topics: "Chủ đề",
    suggestions: "Gợi ý",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Về chúng tôi",
    terms: "Điều khoản sử dụng",
    privacy: "Chính sách bảo mật",
    contact_us: "Liên hệ chúng tôi",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Liên hệ với chúng tôi biểu mẫu",
    name: "Tên",
    email: "E-mail",
    phone: "Điện thoại",
    message: "Tin nhắn",
    notifications: {
      success: "Tin nhắn của bạn đã được gửi.",
    },
    submitted_title: "Cảm ơn bạn đã đạt ra cho chúng tôi!",
    submitted_message:
      "Chúng tôi đánh giá cao thời gian của bạn trong việc liên hệ với chúng tôi. Tin nhắn của bạn đã được nhận và nhóm của chúng tôi hiện đang xem xét nó. Chúng tôi sẽ phản hồi sớm nhất có thể và cảm ơn sự kiên nhẫn của bạn trong thời gian này. Sự quan tâm và phản hồi của bạn rất quan trọng đối với chúng tôi và chúng tôi cam kết cung cấp cho bạn sự hỗ trợ tốt nhất có thể.",
  },
  store_chat: {
    title: "Trò chuyện",
    open_chat: "Chat với chúng tôi",
    close: "Đóng chat",
    write: "Nhập tin nhắn",
    photo: "Thêm ảnh",
    photo_sign_in: "Đăng nhập để thêm ảnh",
    photo_invalid: "Chọn ảnh PNG, JPEG hoặc WebP tối đa 5 MB.",
    photo_label: "Ảnh",
    remove_photo: "Xóa ảnh",
    emoji: "Biểu tượng cảm xúc",
    hello: "Chào {name},",
    hello_guest: "Xin chào,",
    help: "chúng tôi giúp gì được cho bạn?",
    open: "Đang mở cửa",
    open_until: "Đang mở cửa đến {time}",
    closed: "Hiện đã đóng cửa",
    closed_until: "Đã đóng cửa, mở lại {time}",
    back_at: "Trở lại {time}",
    day_time: "{day} lúc {time}",
    answer_minutes: "Thường trả lời trong vài phút",
    answer_hours: "Thường trả lời trong một giờ | Thường trả lời trong {count} giờ",
    answer_days: "Thường trả lời trong một ngày | Thường trả lời trong {count} ngày",
    answer_morning: "Chúng tôi sẽ trả lời vào buổi sáng",
    answer_open: "Chúng tôi sẽ trả lời khi mở cửa lại",
    team: "{names} trả lời tại đây | {names} trả lời tại đây",
    answered: "{name} đã trả lời bạn",
    typing: "Đang nhập…",
    from: "{name} từ {shop}",
    about: "Về {name}",
    this_product: "Sản phẩm này",
    order: "Đơn hàng {code}",
    quick: "Trả lời nhanh",
    conversations: "Cuộc trò chuyện của bạn",
    sign_in: "Đăng nhập",
    sign_in_help: "Xem các cuộc trò chuyện và đơn hàng của bạn",
    fresh: "Cuộc trò chuyện mới",
    start: "Bắt đầu cuộc trò chuyện mới",
    end: "Kết thúc trò chuyện",
    ended: "Cuộc trò chuyện đã kết thúc {day}",
    rate: "Bạn thấy chúng tôi hỗ trợ thế nào?",
    rate_help: "{name} và đội ngũ sẽ thấy đánh giá của bạn.",
    rate_help_team: "Đội ngũ của chúng tôi sẽ thấy đánh giá của bạn.",
    thanks: "Cảm ơn bạn!",
    rate_1: "Tệ",
    rate_2: "Chưa tốt",
    rate_3: "Tạm được",
    rate_4: "Tốt",
    rate_5: "Tuyệt vời",
    where: "Chúng tôi nên trả lời bạn ở đâu?",
    where_help: "Câu trả lời sẽ được gửi tại đây và qua email.",
    name: "Tên của bạn",
    send_message: "Gửi tin nhắn",
    sent_title: "Đã gửi tin nhắn",
    away: "Hiện chúng tôi đã đóng cửa. Câu trả lời cũng sẽ được gửi qua email.",
    away_until: "Hiện chúng tôi đã đóng cửa, mở lại {time}. Câu trả lời cũng sẽ được gửi qua email.",
    sent: "Đã gửi",
    not_sent: "Chưa gửi được",
    retry: "Thử lại",
    copy_code: "Sao chép mã",
    off: "giảm",
    use_in_cart: "Dùng trong giỏ hàng",
    used: "Đã dùng trong giỏ hàng",
    cart_empty: "Hãy thêm sản phẩm vào giỏ hàng trước, rồi dùng mã này.",
    from_price: "Đơn từ {price}",
    up_to: "Tối đa {price}",
    until: "đến hết {date}",
    gift_card: "Thẻ quà tặng",
    gift_added: "Đã thêm vào tài khoản của bạn",
    gift_cards: "Xem thẻ quà tặng của tôi",
    in_cart: "Đã có trong giỏ hàng",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Xác nhận thanh toán",
      payment_success: "Giao dịch hoàn tất.",
      buy_title: "Mua",
      pay_by_giftcards: "Đơn đặt hàng của bạn đã được thanh toán bằng thẻ quà tặng.",
      free_order: "Đơn đặt hàng của bạn là miễn phí.",
      pay_by_cod: "Đơn đặt hàng của bạn đã được thêm dưới dạng tiền mặt khi giao hàng.",
      pay_by_dir:
        "Đơn hàng của bạn đã được thêm thành công. Bây giờ bạn có thể thanh toán bằng cách chuyển tiền trực tiếp và sau đó tải lên biên lai thanh toán trên trang đặt hàng.",
      pay_title: "Sự chi trả",
      qr_code_payment: "Đã tạo địa chỉ mã QR thanh toán.",
      connecting_to_online_gateway: "Kết nối với cổng thanh toán trực tuyến.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Vẫn giữ nguyên từ đầu",
    title_between_start_end: "Còn lại đến cuối cùng",
    title_after_end: "Đã kết thúc",
    title_no_start_end: "Không có khoảng thời gian!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Bạn có thể nhận được một món quà cho mỗi đơn hàng.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Chọn phiếu giảm giá",
    coupon_code: "Mã giảm giá",
    add_coupon: "Thêm phiếu giảm giá",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Hình thức quả bơ không được kích hoạt!",
    last_update: "Cập nhật cuối cùng:",
    step1:
      "1. Nhập tên và thông tin chi tiết của sản phẩm bạn muốn đặt và nhấp vào nút Thêm.",
    title_plc: "Nhập tên của sản phẩm.",
    description_plc: "Bạn có thêm mô tả sản phẩm?",
    link_plc: "Bạn có một liên kết đến sản phẩm?",
    image: "Hình ảnh sản phẩm",
    image_msg: "Bạn có thể gửi hình ảnh sản phẩm nếu cần.",
    add_item: "Thêm mặt hàng",
    items_list: "Danh sách các sản phẩm được yêu cầu",
    currency_msg: "Bạn phải thanh toán số tiền của đơn đặt hàng này bằng đơn vị tiền tệ này.",
    step2:
      "2. Sau khi thêm đầy đủ các mặt hàng mong muốn, bạn bấm vào nút yêu cầu xét duyệt đơn hàng. Ở giai đoạn này, chúng tôi sẽ xem xét đơn đặt hàng và cho bạn biết về giá cả. Bằng cách nhấp vào liên kết này, bạn sẽ có thể xem giá và liên kết thanh toán.",
    order_action: "Đăng ký đặt hàng",
    show_all: "Hiển thị tất cả",
    show_accepted: "Hiển thị các mặt hàng đã được xác nhận",
    last_orders: "Danh sách các đơn đặt hàng gần đây của bạn",
    pending_status: "đang xem xét",
    check_now: "Kiểm tra đơn hàng",
    add_new_order: "Đặt hàng mới",
    pay_online: "Trả tiền trực tuyến",
    pricing_not_completed_message:
      "Đơn đặt hàng của bạn đang được xem xét. Đơn hàng của bạn sẽ sớm được xem xét và định giá và bạn sẽ có thể thanh toán đơn hàng.",

    select_address_message:
      "Vui lòng nhập địa chỉ của bạn và sau đó bạn có thể gửi đơn đặt hàng.",

    delete_item_dialog: {
      title: "Xóa mặt hàng khỏi giỏ hàng",
      message: "Bạn có muốn xóa mặt hàng này khỏi giỏ hàng không?",
      action: "Có, xóa",
    },

    notifications: {
      order_success: "Đơn hàng của bạn đã được đặt thành công.",
      delete_success: "Mục đã bị xóa.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Tạo đơn hàng",
    message:
      "Tạo danh sách sản phẩm bạn muốn mua bằng cách quét mã sản phẩm.",

    currency_msg: "Đơn vị tiền tệ bạn muốn thanh toán.",
    order_action: "Sự chi trả",
    add_new_order: "Đơn hàng mới",
    continue_order: "Tiếp tục đặt hàng",

    delete_item_dialog: {
      title: "Xóa mặt hàng khỏi giỏ hàng",
      message: "Bạn có muốn xóa mặt hàng này khỏi giỏ hàng không?",
      action: "Có, xóa",
    },
    notifications: {
      order_success: "Đơn hàng của bạn đã được đặt thành công.",
      delete_success: "Mục đã bị xóa.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Tải lên hình ảnh của biên lai thanh toán.",
    upload_payment_receipt_done:
      "✔ Bạn đã tải lên hình ảnh biên nhận, hãy đợi sự chấp thuận của chúng tôi. Nếu bạn cần thay đổi, bạn có thể thay thế hình ảnh trước đó bằng hình ảnh mới.",
    public_form_title: "Thông tin tài khoản để chuyển tiền",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Những việc cần làm",
      message: "Chỉ định tiêu đề của công việc bạn muốn làm và cho người mua biết nó đã tiến triển đến đâu.",
    },
    booking: {
      title: "Đặt phòng",
      message: "Đơn hàng này sẽ được xử lý vào một thời điểm xác định, khách hàng đã chọn khoảng thời gian mong muốn, nếu bạn muốn thực hiện bất kỳ thay đổi nào trong khoảng thời gian đã chọn, hãy cho khách hàng biết.",

      selected_checkin: "Khách hàng đã chọn đăng ký",
      selected_checkout: "Khách hàng đã chọn trả phòng",
      change_days_question:
        "Bạn có cần thay đổi trong những ngày khách hàng đã chọn không?",
      show_calendar: "Hiển thị lịch đơn đặt hàng",
    },
    pricing: {
      title: "Định giá",
      message: "Bạn tính phí bao nhiêu cho dịch vụ này?",
    },
    subscription: {
      title: "Đăng ký",
      message:
        "Bạn có thể chọn thời gian đăng ký bằng cách mua dịch vụ này hàng ngày. Hãy cho người mua biết nếu bạn muốn thay đổi các giá trị mặc định mà bạn đã nhập.",
      duration: "Thời gian đăng ký",
    },
    charge: {
      title: "Thù lao",
      message:
        "Bạn đã chỉ định một khoản phí cho mặt hàng này. Bạn có thể thay đổi số tiền tính phí đối với mặt hàng mà khách hàng đã mua.",
      charge: "Thù lao",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Đang chờ kiểm tra quyền truy cập ...",
    no_access_message:
      "Thật không may, bạn không có quyền truy cập vào cửa hàng của chúng tôi.<br/> Xin vui lòng liên hệ với chúng tôi.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Chia sẻ đơn hàng",
    title: "Chia sẻ đơn đặt hàng này với những người khác.",
    message:
      "Đó là một liên kết an toàn, chỉ chia sẻ nó với những người bạn biết. Mọi người có liên kết này đều có thể sao chép đơn đặt hàng của bạn và xem địa chỉ đã chọn. Nó sẽ chứa thông tin về giỏ hàng hiện tại của bạn.",
    valid_period: "Liên kết này sẽ hết hạn sau 48 giờ.",
    import_order_action: "Nhập đơn hàng",
    retrieve_dialog_title: "Lấy đơn đặt hàng bên ngoài",
    address_included: "Chia sẻ các mặt hàng trong giỏ + Địa chỉ",
    address_excluded: "Chỉ chia sẻ các mặt hàng trong giỏ",
    shared_cart_title: "Giỏ hàng được chia sẻ với bạn",
    shared_cart_help: "Xem các sản phẩm này và thêm vào giỏ hàng khi bạn sẵn sàng.",
    shared_cart_quantity: "Số lượng: {count}",
    shared_cart_action: "Thêm vào giỏ hàng của tôi",
    shared_cart_added: "Đã thêm sản phẩm vào giỏ hàng",
    shared_cart_add_failed: "Không thể thêm sản phẩm. Vui lòng thử lại.",
    shared_cart_unavailable: "Liên kết giỏ hàng này không khả dụng. Hãy yêu cầu cửa hàng gửi cho bạn liên kết mới.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Giá cả",
    inventory: "Kiểm kê",
    discount: "Chiết khấu",
  },

  rating: {
    product_rating_message:
      "Sản phẩm này đã nhận được xếp hạng {rate} trên 5 sao và được đánh giá bởi {rate_count} người.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Khám phá!",
      same_tags_subtitle: "Tìm các mặt hàng liên quan đáng chú ý hơn.",
      same_category_subtitle: "Tìm các mặt hàng đáng chú ý hơn trong thể loại này.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Đặt {product} cùng với",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Xem cửa hàng của {vendor}",
  },

  login: {
    welcome: "Chào mừng",
  },


};
