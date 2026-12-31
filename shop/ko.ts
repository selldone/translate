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
    buy_in_store: "스토어에서 구매",
    buy_handoff: "스토어로 이동해 구매를 완료하세요.",
    open_image: "상품 이미지 열기",
    select_media: "미디어 {number} 선택",
    previous_media: "이전 미디어",
    next_media: "다음 미디어",
    price_unavailable: "가격 정보 없음",
    price_unavailable_help: "선택한 옵션의 가격을 확인할 수 없습니다. 스토어에서 현재 가격을 확인하세요.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["매우 가난한", "가난한", "정상", "좋은", "훌륭한"],

  /** @see SFooterSection **/
  footer: {
    map: "지도",
    email: "이메일",
    phone: "핸드폰",
    address: "주소",

    copyright:
      "비상업적인 목적으로만 소스를 참조하여 콘텐츠를 사용합니다({shop_title} 링크). 모든 권리는 {shop_title}에 있습니다.",
    powered_by: "에 의해 구동",
    privacy: "개인 정보 정책",
    term_of_use: "이용약관",
    shop_app_setting: "상점 설정 및 GDPR",

    dialog_setting: {
      title: "상점 응용 프로그램 설정",
      app_list: "신청 목록",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "매진",
    review_unit: "검토",
    not_original: "원본이 아님",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "필터",
    native: {
      title: "애플리케이션 로그인",
      message:
        "이 앱은 스토어 계정 정보에 액세스해야 합니다. 여기에는 이름, 연락처, 주소, 이메일, 주문 내역, 주문 및 이 상점에 대한 댓글 게시에 대한 액세스가 포함됩니다.",
      message_bold:
        "이 스토어에 입장하려면 반드시 공식 스토어 앱을 사용하세요.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "정렬 기준",
    title_small: "정렬 기준..",
    nothing: "아무것도",
    most_views: "최다 조회수",
    most_likes: "가장 인기있는",
    most_recent: "최신",
    most_sell: "가장 잘 팔리는",
    cheapest: "가장 싼",
    most_expensive: "가장 비싼",
    only_available: "사용 가능",
    view_mode: {
      normal: "정상",
      grid: "그리드",
      list: "목록",
      insta: "Insta 스타일",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "가짜",
    action: "경매",
    compare_limit: "10개 항목 제한",
    compare_add: "비교에 추가",
    compare_be_in_list: "비교 목록에서",

    type: "유형",
    brand: "상표",
    category: "범주",
    discount: "할인",
    track_price: "가격 추적",
    waiting_for_auction: "경매를 기다리십니까?",
    inform_auction: "경매에 대해 알려주세요",
    return_in_days: "{days}일 보증 반환",
    support24h7: "연중무휴 24시간 지원",
    support_normal: "근무시간 지원",
    original_guarantee: "원래 보증",
    cod_payment: "대금 상환 지원",

    pros: "장점",
    cons: "단점",

    external_link: "더 읽어보기",
    notifications: {
      congratulation: "축하합니다",
      waiting_list_add_success:
        "이 상품이 경매되면 알려드리겠습니다.",
      waiting_list_delete_success: "경매 대기자 명단에서 나갔습니다.",
    },

    offer_message: "{min_quantity} 구매 이 항목에 대해 {percent}% 할인 받기",
    up_to: "주문당 최대 {per_order}x",
    get_free: "무료로 얻을",
    get_off: "{percent}% 할인 받기",
    select_a_vendor_message: "공급업체를 선택하세요.",
    product_description_header: "{product} 소개",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "청구 수량 · {count} {unit}",
    estimated_total: "예상 합계",
    enter_area: "너비와 길이를 입력하세요",
    enter_volume: "너비, 길이, 높이를 입력하세요",
    check_dimensions: "표시된 치수를 확인하세요",
    minimum_size: "최소 청구 수량 · {count} {unit}",
    invalid_dimension: "{range} {unit} 범위로 입력하세요",
    min_dimension: "최소 {min} {unit}",
    max_dimension: "최대 {max} {unit}",
    size_unavailable: "이 크기는 구매 가능한 수량을 벗어납니다. 치수를 확인하세요.",
    update_size: "장바구니의 크기 변경",
    waiting_for_availability: "사용 가능 여부를 기다리는 중",
    inform_me_when_available: "이것을 기다리고 있습니까?",
    pay_buy: "지불 및 구매",
    quantity: "세다",
    quantity_in_basket: "장바구니에 담긴 상품",
    count_unit: "엑스",
    remove: "제거하다",
    add_to_basket: "장바구니에 추가",
    buy: "구입하다",
    subscribe_now: "지금 구독",
    unsubscribe: "구독 취소",
    select_a_subscription_plan: "플랜을 먼저 선택하세요!",
    manage_subscriptions: "구독 관리",
    notifications: {
      inform_add_success: "사용 가능하게 되면 알려 드리겠습니다.",
      inform_remove_success: "대기자 명단에서 삭제되었습니다.",
    },
    zip_pin_input: "우편번호 / PIN",
    zip_pin_not_available_msg: "이 위치에서는 이용할 수 없습니다!",
    zip_pin_placeholder: "우편번호/PIN 코드를 선택하세요...",
    sales_location: "어디에서 구매하시나요?",
    sales_location_country: "국가",
    sales_location_state: "주/지역",
    sales_location_postal: "우편번호",
    sales_location_use: "이 위치 사용",
    sales_location_saved: "위치 선택됨",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "검토",
    spec: "투기",
    comments: "코멘트",
    price: "가격",
    rate: "비율",
    comment: "논평",
    warranty: "보증",
    return_policy: "반품 정책",
    guide: "가이드",
    shipping: "배송",
    related_products_title: "관련 상품",
    related_categories_title: "컬렉션에서 발견",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "주문 내역",
      profile: "내 프로필",
      favorites: "좋아하는 아이템",
      gift_cards: "기프트 카드",
      return_requests: "반품된 주문",
      basket: "쇼핑 카트",
    },
    user_menu: {
      my_shops: "내 상점",
      go_to_admin: "{shop_name} 관리",
      exit_from: "{shop_name} 로그아웃",
      logout_failed: "로그아웃하지 못했습니다. 다시 시도하세요.",
      chips: "{chips} 칩",
    },
    login_to_shop: "스토어에 로그인",
    login_to_shop_short: "로그인",
    item_in_basket_message: "{count} 이 항목은 장바구니에 있습니다.",
    search_title: "{shop_name} 매장에서 검색",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "카트",
    basket_is_empty: "장바구니가 비어 있습니다.",
    total_price: "총",
    view_basket: "장바구니",
    more: "더 ...",
    accept_and_pay: "점검",
    items: "항목",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "거부됨",
    table: {
      code: "주문 코드",
      reserved: "날짜",
      delivery_state: "배송 상황",
      price: "총 가격",
      status: "지불 상태",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "주문 코드",
      items: "아이템",
      reserved: "날짜",
      delivery_state: "최신 상태",
      price: "총 가격",
      status: "지불 상태",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "기프트 카드",
      comments: "코멘트",
      favorites: "즐겨찾기",
      return_requests: "보고",
      addresses: "구애",
      profile: "프로필",
      orders: "명령",
      wallets: "지갑",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "내 지갑",
    subtitle: "자격이 있고 캐시백 프로그램이 활성화되어 있으면 주문 금액의 일부가 지갑에 적립됩니다. 이 금액은 다음 구매에 사용할 수 있습니다."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'내 지갑 잔액',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "주문하다",

    hero: {
      placed: "{date} 주문",
      items: "상품 {count}개 | 상품 {count}개",
      track: "배송 조회",
      cancel_countdown: "이 주문이 취소되기까지 남은 시간:",
      pay: { title: "결제를 완료하세요", lead: "주문이 저장되었습니다. 지금 결제하시면 판매자에게 주문을 전달합니다." },
      review: { title: "주문 접수 완료", lead: "판매자가 주문을 검토 중이며 곧 확정할 예정입니다." },
      confirmed: { title: "주문 확정", lead: "판매자가 주문을 확정했으며 곧 준비를 시작합니다." },
      preparing: { title: "주문 상품 준비 중", lead: "판매자가 주문 상품을 준비하고 있습니다." },
      sent: { title: "배송 중", lead: "주문 상품이 발송되었습니다. 아래 배송 조회 정보로 확인하세요." },
      pickup: { title: "픽업 준비 완료", lead: "주문 상품이 픽업 장소에서 기다리고 있습니다." },
      pickup_action: "픽업 정보",
      delivered: {
        title: "배송 완료",
        lead: "주문이 완료되었습니다. 구매해 주셔서 감사합니다.",
        lead_dated: "주문 상품이 {date}에 배송되었습니다.",
        lead_return: "대상 상품은 {date}까지 반품할 수 있습니다.",
      },
      cancelled: { title: "주문 취소됨", lead: "이 주문은 취소되었습니다." },
    },

    credit_notes: {
      title: "환불 명세서",
      invoice: "원본 인보이스",
      issued: "발행일: {date}",
      full: "전액 환불",
      partial: "부분 환불",
      preview: "PDF 보기",
      preview_named: "환불 명세서 {number} PDF 보기",
      download: "PDF 다운로드",
      download_named: "환불 명세서 {number} PDF 다운로드",
      unavailable: "환불 명세서를 불러오지 못했습니다.",
      denied: "현재 주문 접근 권한으로는 환불 명세서를 볼 수 없습니다.",
      pdf_unavailable: "이 PDF를 열 수 없습니다. 다시 시도하세요.",
      retry: "다시 시도",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "지불",
      payment_waiting: "결제 대기 중",
      payment_completed: "유급의",
      table: {
        title: "제목",
        amount: "양",
        description: "설명",
      },
      total_payment: "금액 지급",
      discount: "할인",
      discount_code: "할인 코드",
      delivery_fee: "배송비",
      delivery_fee_after: "배송료 없음",

      total_price: "총 품목 가격",
      total_items_discount: "아이템 할인",
      total_price_after_offers: "제안 적용 후 합계",
      total_order_price_before_tax: "세전 총 가격",

      buyer_payment: "구매자 지불 금액",

      payment_is_in_require_capture_message:
        "결제를 받았지만 아직 매입 처리되지 않았습니다.",
      settle_the_earlier_bill_first: "먼저 이전 청구서를 정산하세요!",
      total: "합계",
      invoice_pdf: "인보이스 다운로드(PDF)",
      details: "결제 정보",
      subscribed: "구독 중",
      unsubscribed: "구독 취소됨",
      not_paid_yet: "미결제",
      cash_review_pending: "현금 결제 확인 중",
      by_subscription: "구독 결제",
      portal: "구독 관리",
      portal_note: "결제 내역, 현재 요금제, 저장된 결제 수단.",
    },
    billing: {
      title: "청구 정보",
      tax_id: "납세자 번호",
    },
    chat: {
      empty: "이 주문에 대해 궁금한 점이 있으신가요? 여기에서 판매자에게 메시지를 보내세요.",
      placeholder: "판매자에게 보낼 메시지를 입력하세요",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "고객 미방문",
      your_timezone: "내 시간대",
      provider_time: "서비스 제공자 현지 시간",
      add_to_calendar: "캘린더에 추가",
      appointment_reminder: "예약 한 시간 전에 이메일로 알림 받기",
      title: "서비스 진행 상황",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "반품 요청",
    },
    files: {
      scan_note: "다운로드한 파일은 열기 전에 백신 프로그램으로 검사하세요.",
      count: "파일 {count}개 | 파일 {count}개",
      contact: "스토어에 문의",
      paused: "다운로드가 일시 중지되었습니다.",
      paused_until: "{date}까지 다운로드가 일시 중지됩니다.",
      paused_note: "파일은 안전하게 보관되며 주문 내역은 계정에 그대로 남아 있습니다. 스토어에 문의하세요.",
      paused_until_note: "스토어의 다운로드 한도를 현재 모두 사용했습니다. 파일은 안전하게 보관되며 주문 내역은 계정에 그대로 남아 있습니다. 파일이 더 빨리 필요하면 스토어에 문의하세요.",
      paused_list_note: "파일이 더 빨리 필요하면 스토어에 문의하세요.",
      gone: "이 파일은 더 이상 제공되지 않습니다.",
      gone_note: "스토어에 문의하세요. 주문 내역과 영수증은 계정에 그대로 남아 있습니다.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "주문 철회",
      withdrawn: "이 주문은 철회되었습니다.",
      until: "{date}까지 이 주문을 철회할 수 있습니다.",
      expired: "이 주문의 철회 기간이 만료되었습니다.",
      expired_on: "이 주문의 철회 기간은 {date}에 종료되었습니다.",
      no_auto_refund:
        "이 결제 수단은 자동 환불을 지원하지 않습니다. 판매자에게 문의하세요.",
      action: "주문 철회",
      confirm_title: "주문 철회 확인",
      confirm_message:
        "이 작업은 결제 금액 전액에 대한 자동 환불을 요청합니다. 주문이 아직 발송되지 않았다면 자동으로 취소됩니다.",
      confirm_check:
        "이 주문을 철회하고 전액 환불을 요청하는 것을 확인합니다.",
      confirm_action: "철회 확인",
      submitted: "주문 철회가 접수되었습니다.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "배달",
      subtitle: "구매자 정보",
      confirm_received_action: "제품 수령 확인",
      confirm_received_info:
        "주문을 받으셨다면 확인 버튼을 클릭하세요. 필요한 경우 확인을 받으면 추천서를 제출할 수 있습니다.",
      confirm_title: "주문 상품을 받으셨나요?",
      confirm_pickup_title: "주문 상품을 픽업하셨나요?",
      confirm_auto: "확인하지 않으면 {when} 자동으로 완료됩니다.",
      Recipient: "받는 사람",
      bill: "송장",
      name: "이름",
      tel: "핸드폰",
      email: "이메일",
      country: "국가",
      state: "상태",
      city: "도시",
      address: "주소",
      building_no: "건물 번호",
      unit_no: "단위 번호",
      postal_code: "우편번호",
      description: "설명",
      order_delivered: "주문이 배송되었습니다.",
      delivery_time: "배달 시간",
      tracking_code: "추적 코드",
      tracking_url: "추적 URL",
      copy: "복사",
      copied: "복사됨",
      track_carrier: "배송사 사이트에서 조회",
      delivered_on: "{date} 배송 완료.",
      picked_up_on: "{date} 픽업 완료.",
      cancelled_before_ship:
        "이 주문은 발송 전에 취소되었습니다. 배송되는 상품은 없습니다.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "배송 현황",
        pickup_title: "픽업 현황",
        carrier: "배송 업체",
        service: "배송 서비스",
        courier: "스토어 배달원",
        store: "스토어 직접 배송",
        call_courier: "배달원에게 전화",
        waiting: "주문이 발송되면 여기에 배송 조회 정보가 표시됩니다.",
        waiting_pickup:
          "주문 상품의 픽업 준비가 완료되면 여기에 표시됩니다.",
        placed: "주문 완료",
        scheduled: "배송사 집하 예정",
        sent_service: "{carrier}에 인계됨",
        sent_courier: "배달원에게 인계됨",
        sent_store: "{seller}에서 발송",
        ready: "픽업 준비 완료",
        ready_note: "주문 상품이 픽업 장소에서 기다리고 있습니다.",
        transit: "배송 중",
        transit_service:
          "{carrier}에서 상품을 배송하고 있습니다. 새로운 배송 스캔 정보가 여기에 표시됩니다.",
        transit_courier: "{carrier} 님이 주문 상품을 배달하는 중입니다.",
        transit_store:
          "{seller}에서 이 주문을 직접 배송합니다. 이 배송 방법은 실시간 조회를 지원하지 않습니다.",
        scan: "배송사 업데이트",
        cod_paid: "배송 시 대금 수령 완료",
        delivered: "배송 완료",
        delivered_note: "수령인에게 전달됨",
        picked_up: "픽업 완료",
        picked_up_note: "픽업 장소에서 수령함",
        returned: "판매자에게 반송됨",
        returned_note: "상품이 반송되어 고객님께 전달되지 않았습니다.",
        canceled: "배송 취소됨",
        canceled_note: "판매자 또는 배송사가 이 배송을 취소했습니다.",
        next_delivery: "배송",
        next_pickup: "픽업",
      },

      notifications: {
        confirm_delivery: "주문이 확인되었습니다.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "상품의 독창성 보증",
      return: "반품",
      return_item: "상품 반품",
      customized: "맞춤 설정됨",
      waiting_confirm: "판매자의 상품 확인 대기 중",
      returnable_until: "{date}까지 반품 가능",
      return_requested: "반품 요청됨",
      view_request: "요청 보기",
      table: {
        product: "상품명",
        count: "세다",
        unit_price: "단가",
        total_price: "총 가격",
        discount: "할인",
        final_price: "최종 가격",
        returned: "반환",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "반품",
    count_input: "반품된 품목 수",
    count_input_message: "얼마나 많은 항목을 반환합니까?",
    reason_input: "반품 사유",
    reason_input_message: "이 항목을 반품하는 이유를 선택하십시오.",
    note_input: "설명",
    note_input_hint: "반품사유 설명..",
    note_input_message:
      "필요한 경우 이 품목을 반품하는 이유를 설명하십시오.",
    media_message:
      "여기에 제품의 이미지, 오디오 또는 비디오를 업로드하여 제품 상태 정보에 대한 더 나은 지원을 받을 수 있습니다. 파일을 선택하면 자동으로 전송 및 확인됩니다.",
    video: "동영상",
    voice: "목소리",
    add_action: "반품 요청 보내기",
    notifications: "반품 요청이 성공적으로 등록되었습니다.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "주문하다",
    info: {
      title: "구매한 가상 제품",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "내 개인 정보",
    name: "이름",
    email: "이메일",
    tel: "전화",
    identity: "입증",
    success_kyc: "검증된 KYC",
    no_kyc: "KYC 없음",
    club: "사용자 수준",
    subscription: "뉴스 구독",
    leave_shop: "이 상점을 떠나고 모든 고객 레벨을 제거하십시오.",
    leave_shop_action: "가게 나가기",
    edit_personal_info: "개인정보 수정",
    leave_dialog: {
      title: "가게 나가기",
      message:
        "이 상점을 구독 취소해도 주문 정보와 기록은 삭제되지 않습니다.",
      action: "떠나다",
    },
    notifications: {
      leave_success: "가게 나가기",
    },
    club_table: {
      discount: "할인",
      limit: "한계",
      currency: "통화",
      free_shipping: "무료 배송",
    },

    my_profile: {
      title: "내 프로필",
      subtitle: "스토어에서 사용하는 내 고객 프로필 정보입니다.",
      edit_action: "프로필 편집"
    },
    subscribe_status: {
      subscribed: "이메일로 최신 소식과 프로모션을 받도록 구독 중입니다.",
      unsubscribed: "이메일로 소식이나 프로모션을 받도록 구독하지 않았습니다."
    },
    my_club: {
      subtitle: "내 클럽 등급과 혜택입니다."
    },
    kyc: {
      subtitle: "내 글로벌 신원 확인 정보입니다."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "예약 선금",
    deposit_preview: {
      now: "지금 낼 선금",
      confirms: "판매자 확인",
      manual: "자동으로 결제되지 않습니다",
      later: "확인 후 결제",
      note: "선금은 총액에서 차감됩니다. 주문 페이지에서 잔액을 결제하세요.",
      refunds: "선금 환불",
      rate: "선금의 {percent}%",
      kept: "판매자 귀속 금액",
    },
    service_balance: "판매자 확인 후 결제할 잔액",
    service_cancel_refund: "예약 취소 시 환불액",
    service_no_show_refund: "미방문 시 환불액",
    service_other_refund: "그 외 결제 금액은 전액 환불됩니다.",
    service_deposit_separate: "선금이 필요한 서비스는 별도로 주문해 주세요.",
    vendor_service_contact_notice: "이 주문을 처리하는 판매자는 이메일 주소와 입력하신 이름 또는 전화번호를 볼 수 있습니다.",
    order_summary: "주문 요약",
    bill_unavailable: "합계 금액을 계산하지 못했습니다.",
    retry_bill: "다시 시도",
    title: "쇼핑 카트",
    total_price: "총액",
    shipping: "배송비",
    free_shipping: "무료 배송",
    shipping_not_pay: "포함되지",
    total_discount: "총 할인",
    customer_club: "클라이언트 클럽 회원",
    customer_club_discount: "회원 할인",
    final_price: "최종 결제",
    lead_time: "준비 시간",
    lead_time_unit: "시간",
    receive_time: "원하는 배달 시간",
    select_time: "배송 시간 선택",
    no_select_time: "최대한 빨리",
    transportation_type: "배송 유형",
    days_input: "배송일",
    days_input_label: "날",
    days_input_no_data: "하루 이상 선택",
    time_input: "배달 시간",
    time_input_label: "배달 시간",
    time_input_label_no_data: "시간 간격을 하나 이상 선택하십시오.",
    support_cod: "현금 착불",
    not_support_cod: "현지에서 결제할 수 없습니다!",
    final_confirm_action: "최종 주문 확인",
    pay_and_complete_action: "지금 지불하세요",
    pre_confirm_service: "요청 제출",
    cross_selling_discount: "컬렉션 할인",

    errors: {
      no_address: "주문을 배송받을 주소를 선택합니다.",
      no_phone: "상품 수령을 조율할 연락처를 입력하세요.",
      select_billing_country: "청구서 수신 국가 선택",
      select_billing_state: "세금 지역 선택",
    },
    same_billing_address: "수신자 정보와 동일한 청구 정보",
    invoice_recipient: "인보이스 수령인",
    same_billing_address_desc:
      "청구 주소는 배송 주소와 동일합니다.",
    custom_billing_info: "다른 결제 정보",
    custom_billing_info_desc:
      "TAX 번호를 입력하고 청구를 위해 다른 주소를 설정할 수 있습니다.",
    basket_empty: "바구니가 비어 있습니다",
    browse_products: "쇼핑 계속하기",
    extra_shipping_count: "{count}개의 패키지를 받게 됩니다.",
    select_location_error:
      "지도에서 화물 수령 장소를 찾아 지도 중앙에 있는 표시를 클릭하면 정확한 수령인 주소를 알 수 있습니다.",

    billing_business_desc: "TAX 번호가 있는 비즈니스 계정입니다.",
    billing_personal_desc: "개인 계정입니다.",
    business_vat: {
      enter_details: "청구 정보 입력",
      street_address: "도로명 주소",
      number_hint: "EU 부가가치세(VAT) 확인을 위해 국가 코드 접두어를 포함하세요.",
      verification_details:
        "확인 시 부가가치세 번호와 사업자 정보가 EU VAT 정보 교환 시스템(VIES)으로 전송됩니다.",
      verify: "부가가치세 번호 확인",
      complete_details: "확인하려면 등록된 사업자명과 전체 청구 주소를 입력하세요.",
      verified: "부가가치세 번호와 사업자 정보가 확인되었습니다. 이 주문에는 일반 세금 규정이 적용됩니다.",
      reverse_charge: "부가가치세 번호가 확인되었습니다. 이 주문의 대상 상품에는 역과세(리버스 차지)가 적용됩니다.",
      invalid: "부가가치세 번호를 확인할 수 없습니다. 번호와 국가를 확인하세요. 일반 세금 규정이 적용됩니다.",
      unavailable: "부가가치세 번호 확인을 일시적으로 사용할 수 없습니다. 일반 세금 규정이 적용됩니다.",
      identity_unconfirmed: "VIES에서 이 사업자 정보를 확인하지 못했습니다. 등록된 상호와 주소를 확인하세요. 일반 세금 규정이 적용됩니다.",
      not_eligible: "이 주문은 EU 부가가치세 확인 대상이 아닙니다. 일반 세금 규정이 적용됩니다.",
      save_failed: "청구 정보 변경 사항을 저장하지 못했습니다.",
      retry_save: "다시 저장",
    },
    removed_items: {
      title: "이 주문에 포함되지 않은 상품",
      hint: "장바구니의 나머지 상품은 그대로 구매할 수 있습니다. 위치나 주소가 잘못되었다면 수정하세요. 그러면 상품이 장바구니에 다시 담깁니다.",
    },

    no_billing_title: "청구 없음",
    no_billing_desc: "청구 주소를 비워 둡니다.",

    can_pay_cod_message:"이 주문은 배송 시 현금으로 결제할 수 있습니다.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "엑스",
    lead_unit: "시간",
    count_input: "세다",
    edit_add_ons: "추가 옵션 편집",

    price_changed: "가격이 변경되었습니다. 새로운 가격:",
    offer: "{percent}% 할인된 {count}x개 항목 받기",
    offer_free: "{count}x 무료로 받기",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "내 주소",
    subtitle:"저장된 주소를 여기에서 확인하고 새 주소를 쉽게 추가하세요.",
    new_action: "새 주소",
    receiver: "받는 사람",
    address: "주소",
    building_no: "번호판",
    building_unit: "단위",
    postcode: "우편번호",
    tel: "전화",
    description: "메모",

    map: {
      title: "내 주소",
      confirm: "주소 등록",
      address_type: "주소",
      receptor_type: "받는 사람",
    },
    add_dialog: {
      title: "새 주소 이름",
      message: "새 주소의 제목을 입력합니다.",
      address_name_input: "주소(필수)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "반품 요청",
    subtitle:"반품 요청을 여기에서 확인하세요. 반품 정책이 있는 상품은 주문 페이지에서 반품 요청을 제출할 수 있습니다.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "위시리스트",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "내 댓글",
    first_post: "첫 번째 게시물",
    last_edit: "마지막 수정",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "내 기프트 카드",
    add_action: "카드 추가",
    add_card_dialog: {
      title: "기프트 카드 추가",
      message:
        "카드번호와 보안코드를 입력합니다. 기프트 카드가 계정에 추가됩니다.",
      card_number_input: "카드 번호",
      info: "참고: 상점에서 구매할 때 기프트 카드로 결제할 수 있는 옵션이 표시됩니다. 이 옵션을 선택하면 충전 잔액이 주문 금액에서 차감됩니다.",
      add_action: "카드 등록",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "제품 비교",
    action_button: "비교하다",

    /** {@see SComparisonList} **/
    list: {
      no_data: "비교 목록에 추가된 제품이 없습니다.",
      price: "가격",
      type: "유형",
      brand: "상표",
      warranty: "보증",
      variants_comparison: "제품 변형 비교",
      spec: "기술 사양",
      pros: "장점",
      cons: "단점",
      user_review: "사용자 의견",
      rating: "평가",
      rating_count: "리뷰 수",
      info: "다음 링크를 보내 친구와 이 제품 비교표를 공유하거나 이 링크를 저장하여 나중에 액세스할 수 있습니다.",
      copy_action: "비교 링크 복사",
      check_list: ["예", "가지다"],
      cross_list: ["아니요", "하지 않았다"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "원본만",
    only_has_discount: "할인만",
    price_range: "가격 범위",
    brands: "상표",
    main_shop_page: "스토어 메인 페이지",
    home: "집",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "친애하는 {user}님, 이 제품을 구매하셨습니다. 이 제품에 대해 어떻게 생각하세요?",
    notification: {
      title: "축하합니다",
      message: "귀하의 댓글이 녹음되었습니다.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "블로그",
    add_new_blog: "새 블로그",
    popular: "인기 있는",
    topics: "주제",
    suggestions: "제안",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "회사 소개",
    terms: "이용약관",
    privacy: "개인 정보 정책",
    contact_us: "문의하기",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "문의하기 양식",
    name: "이름",
    email: "이메일",
    phone: "핸드폰",
    message: "메시지",
    notifications: {
      success: "귀하의 메시지가 전송되었습니다.",
    },
    submitted_title: "문의해 주셔서 감사합니다!",
    submitted_message:
      "시간을 내어 문의해 주셔서 감사합니다. 귀하의 메시지가 접수되었으며 현재 저희 팀에서 검토 중입니다. 최대한 빨리 답변해 드리겠습니다. 그동안 기다려 주셔서 감사합니다. 귀하의 관심과 피드백은 우리에게 중요하며, 가능한 최고의 지원을 제공하기 위해 최선을 다하고 있습니다.",
  },
  store_chat: {
    title: "채팅",
    open_chat: "채팅 상담",
    close: "채팅 닫기",
    write: "메시지 입력",
    photo: "사진 추가",
    photo_sign_in: "사진을 추가하려면 로그인하세요",
    photo_invalid: "5 MB 이하의 PNG, JPEG 또는 WebP 사진을 선택해 주세요.",
    photo_label: "사진",
    remove_photo: "사진 삭제",
    emoji: "이모지",
    hello: "{name}님, 안녕하세요",
    hello_guest: "안녕하세요,",
    help: "무엇을 도와드릴까요?",
    open: "지금 영업 중",
    open_until: "영업 중 · 종료 {time}",
    closed: "지금은 영업 종료",
    closed_until: "영업 종료 · 오픈 {time}",
    back_at: "다시 시작: {time}",
    day_time: "{day} {time}",
    answer_minutes: "보통 몇 분 안에 답변해요",
    answer_hours: "보통 1시간 안에 답변해요 | 보통 {count}시간 안에 답변해요",
    answer_days: "보통 하루 안에 답변해요 | 보통 {count}일 안에 답변해요",
    answer_morning: "아침에 답변드릴게요",
    answer_open: "영업을 다시 시작하면 답변드릴게요",
    team: "담당: {names} | 담당: {names}",
    answered: "{name}님의 답변이 도착했어요",
    typing: "입력 중…",
    from: "{shop}의 {name}",
    about: "문의 대상: {name}",
    this_product: "이 상품",
    order: "주문 {code}",
    quick: "빠른 답변",
    conversations: "내 대화",
    sign_in: "로그인",
    sign_in_help: "대화와 주문 내역을 확인하세요",
    fresh: "새 대화",
    start: "새 대화 시작",
    end: "대화 종료",
    ended: "대화 종료: {day}",
    rate: "상담은 어떠셨나요?",
    rate_help: "평가는 {name}님과 팀에게 공유돼요.",
    rate_help_team: "평가는 저희 팀에게 공유돼요.",
    thanks: "감사합니다!",
    rate_1: "나빠요",
    rate_2: "별로예요",
    rate_3: "보통이에요",
    rate_4: "좋아요",
    rate_5: "최고예요",
    where: "어디로 답변드릴까요?",
    where_help: "답변은 여기와 이메일로 보내드려요.",
    name: "이름",
    send_message: "메시지 보내기",
    sent_title: "메시지를 보냈어요",
    away: "지금은 영업이 종료되었어요. 답변은 이메일로도 보내드려요.",
    away_until: "지금은 영업이 종료되었어요. 오픈: {time}. 답변은 이메일로도 보내드려요.",
    sent: "전송됨",
    not_sent: "전송 실패",
    retry: "다시 시도",
    copy_code: "코드 복사",
    off: "할인",
    use_in_cart: "장바구니에서 사용",
    used: "장바구니에 적용됨",
    cart_empty: "먼저 장바구니에 상품을 담은 후 이 코드를 사용해 주세요.",
    from_price: "{price} 이상 구매 시",
    up_to: "최대 {price}",
    until: "{date}까지",
    gift_card: "기프트 카드",
    gift_added: "계정에 추가되었어요",
    gift_cards: "내 기프트 카드 보기",
    in_cart: "장바구니에 있음",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "지불 확인서",
      payment_success: "결제가 완료되었습니다.",
      buy_title: "구입하다",
      pay_by_giftcards: "귀하의 주문은 기프트 카드로 결제되었습니다.",
      free_order: "주문은 무료입니다.",
      pay_by_cod: "주문이 착불로 추가되었습니다.",
      pay_by_dir:
        "주문이 성공적으로 추가되었습니다. 이제 무통장 입금으로 결제 후 주문 페이지에서 결제 영수증을 업로드 할 수 있습니다.",
      pay_title: "지불",
      qr_code_payment: "결제 QR 코드 주소가 생성되었습니다.",
      connecting_to_online_gateway: "온라인 지불 게이트웨이에 연결합니다.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "시작에 머물렀다",
    title_between_start_end: "끝까지 남았다",
    title_after_end: "완성된",
    title_no_start_end: "기간없이!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "주문당 하나의 선물을 받을 수 있습니다.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "쿠폰 선택",
    coupon_code: "쿠폰 코드",
    add_coupon: "쿠폰 추가",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "아보카도 양식이 활성화되지 않았습니다!",
    last_update: "마지막 업데이트:",
    step1:
      "1. 주문하려는 상품의 이름과 내용을 입력하고 추가 버튼을 클릭하세요.",
    title_plc: "제품명을 입력하세요.",
    description_plc: "더 많은 제품 설명이 있습니까?",
    link_plc: "제품에 대한 링크가 있습니까?",
    image: "제품 이미지",
    image_msg: "필요한 경우 제품 이미지를 보낼 수 있습니다.",
    add_item: "아이템 추가",
    items_list: "요청된 제품 목록",
    currency_msg: "이 통화로 이 주문 금액을 지불해야 합니다.",
    step2:
      "2. 원하는 항목을 모두 추가한 후 주문 검토 요청 버튼을 클릭합니다. 이 단계에서 주문을 검토하고 가격을 알려드립니다. 이 링크를 클릭하면 가격과 결제 링크를 볼 수 있습니다.",
    order_action: "주문 등록",
    show_all: "모두 보이기",
    show_accepted: "확인된 항목 표시",
    last_orders: "최근 주문 목록",
    pending_status: "검토 중",
    check_now: "주문 확인",
    add_new_order: "새로 주문하기",
    pay_online: "온라인 결제",
    pricing_not_completed_message:
      "주문을 검토 중입니다. 귀하의 주문은 곧 검토되고 가격이 책정되며 주문을 지불할 수 있습니다.",

    select_address_message:
      "주소를 입력한 후 주문을 제출할 수 있습니다.",

    delete_item_dialog: {
      title: "장바구니에서 항목 제거",
      message: "장바구니에서 이 항목을 삭제하시겠습니까?",
      action: "예, 삭제",
    },

    notifications: {
      order_success: "주문이 완료되었습니다.",
      delete_success: "항목이 삭제되었습니다.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "주문 생성",
    message:
      "제품 코드를 스캔하여 구매하려는 제품 목록을 만듭니다.",

    currency_msg: "지불하려는 통화.",
    order_action: "지불",
    add_new_order: "새 주문",
    continue_order: "계속 주문",

    delete_item_dialog: {
      title: "장바구니에서 항목 제거",
      message: "장바구니에서 이 항목을 삭제하시겠습니까?",
      action: "예, 삭제",
    },
    notifications: {
      order_success: "주문이 완료되었습니다.",
      delete_success: "항목이 삭제되었습니다.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "결제 영수증 이미지를 업로드합니다.",
    upload_payment_receipt_done:
      "✔ 이미 영수증 이미지를 업로드하셨으니 승인을 기다리세요. 변경해야 하는 경우 이전 이미지를 새 이미지로 교체할 수 있습니다.",
    public_form_title: "송금을 위한 계좌 정보",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "할 일 목록",
      message: "하고 싶은 작업의 제목을 지정하고 구매자에게 작업이 얼마나 진행되었는지 알려주십시오.",
    },
    booking: {
      title: "예약/예약",
      message: "이 주문은 지정된 시간에 처리되며 고객이 원하는 기간을 선택했으며 선택한 기간에 변경을 원할 경우 고객에게 알려주십시오.",

      selected_checkin: "고객이 선택한 체크인",
      selected_checkout: "고객이 선택한 체크아웃",
      change_days_question:
        "고객이 선택한 요일에 변경해야 합니까?",
      show_calendar: "주문 캘린더 표시",
    },
    pricing: {
      title: "가격",
      message: "이 서비스에 대해 얼마를 청구합니까?",
    },
    subscription: {
      title: "신청",
      message:
        "이 서비스를 매일 구매하여 구독 기간을 선택할 수 있습니다. 이미 입력한 기본값을 변경하려면 구매자에게 알리십시오.",
      duration: "구독 기간",
    },
    charge: {
      title: "요금",
      message:
        "이 항목에 대한 요금을 지정했습니다. 고객이 구매한 상품의 청구금액을 변경할 수 있습니다.",
      charge: "요금",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "액세스 확인을 기다리는 중...",
    no_access_message:
      "불행히도, 당신은 우리 가게에 액세스할 수 없습니다.<br/> 연락주세요.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "공유 주문",
    title: "이 주문을 다른 사람들과 공유하십시오.",
    message:
      "안전한 링크이므로 아는 사람과만 공유하십시오. 이 링크가 있는 모든 사용자는 주문을 복제하고 선택한 주소를 볼 수 있습니다. 여기에는 현재 장바구니에 대한 정보가 포함됩니다.",
    valid_period: "이 링크는 48시간 후에 만료됩니다.",
    import_order_action: "수입 주문",
    retrieve_dialog_title: "외부 주문 검색",
    address_included: "장바구니 항목 공유 + 주소",
    address_excluded: "장바구니 항목만 공유",
    shared_cart_title: "공유된 장바구니",
    shared_cart_help: "상품을 확인하고 준비되면 장바구니에 담으세요.",
    shared_cart_quantity: "수량: {count}",
    shared_cart_action: "내 장바구니에 담기",
    shared_cart_added: "장바구니에 상품을 담았습니다",
    shared_cart_add_failed: "상품을 담지 못했습니다. 다시 시도하세요.",
    shared_cart_unavailable: "이 장바구니 링크는 사용할 수 없습니다. 스토어에 새 링크를 요청하세요.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "물가",
    inventory: "목록",
    discount: "할인",
  },

  rating: {
    product_rating_message:
      "이 제품은 별 5개 중 {rate} 등급을 받았으며 {rate_count}명이 평가했습니다.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "탐구하다!",
      same_tags_subtitle: "더 주목할만한 관련 항목을 찾으십시오.",
      same_category_subtitle: "이 카테고리에서 더 많은 주목할만한 항목을 찾으십시오.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} 함께 주문",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} 스토어 보기",
  },

  login: {
    welcome: "환영합니다",
  },


};
