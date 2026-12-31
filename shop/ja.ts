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
    buy_in_store: "ストアで購入",
    buy_handoff: "ストアに移動して購入を完了してください。",
    open_image: "商品画像を開く",
    select_media: "メディア {number} を選択",
    previous_media: "前のメディア",
    next_media: "次のメディア",
    price_unavailable: "価格を表示できません",
    price_unavailable_help: "この選択肢の価格は表示できません。ストアを開いて最新の価格をご確認ください。",
  },
  /** @see SShopProductRatingView **/
  surveys: ["非常に貧しい", "貧しい", "普通", "良い", "素晴らしい"],

  /** @see SFooterSection **/
  footer: {
    map: "地図",
    email: "Eメール",
    phone: "電話",
    address: "住所",

    copyright:
      "非営利目的でのみ、ソースを参照してコンテンツを使用する（{shop_title}とのリンク）。すべての権利は{shop_title}に帰属します。",
    powered_by: "搭載",
    privacy: "プライバシーポリシー",
    term_of_use: "利用規約",
    shop_app_setting: "ショップの設定とGDPR",

    dialog_setting: {
      title: "ショップアプリケーション設定",
      app_list: "アプリケーションのリスト",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "完売",
    review_unit: "レビュー",
    not_original: "オリジナルではない",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "フィルター",
    native: {
      title: "アプリケーションログイン",
      message:
        "このアプリは、ストアアカウント情報にアクセスする必要があります。これには、名前、連絡先番号、住所、電子メール、注文履歴、注文、およびこのストアへのコメントの投稿へのアクセスが含まれます。",
      message_bold:
        "このストアに入るには、必ず公式ストアアプリを使用してください。",
    },
  },

  /** @see SortView **/
  sort: {
    title: "並び替え",
    title_small: "並び替え..",
    nothing: "何もない",
    most_views: "ほとんどのビュー",
    most_likes: "最も人気のある",
    most_recent: "最新",
    most_sell: "ベストセラー",
    cheapest: "最も安い",
    most_expensive: "最も高価な",
    only_available: "利用可能",
    view_mode: {
      normal: "普通",
      grid: "グリッド",
      list: "リスト",
      insta: "インスタ",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "偽",
    action: "競売",
    compare_limit: "10アイテム制限",
    compare_add: "比較リストに追加",
    compare_be_in_list: "比較リスト",

    type: "タイプ",
    brand: "ブランド",
    category: "カテゴリー",
    discount: "割引",
    track_price: "トラック価格",
    waiting_for_auction: "オークションを待っていますか？",
    inform_auction: "オークションについて教えてください",
    return_in_days: "{days}日保証返品",
    support24h7: "24時間7日間のサポート",
    support_normal: "労働時間のサポート",
    original_guarantee: "元の保証",
    cod_payment: "代金引換サポート",

    pros: "長所",
    cons: "短所",

    external_link: "続きを読む",
    notifications: {
      congratulation: "おめでとう",
      waiting_list_add_success:
        "この商品がオークションにかけられたらお知らせします。",
      waiting_list_delete_success: "オークションの順番待ちリストを終了しました。",
    },

    offer_message: "{min_quantity}を購入すると、これらのアイテムが{percent}％オフになります",
    up_to: "注文ごとに最大{per_order}x",
    get_free: "自由になる",
    get_off: "{percent}％オフをゲット",
    select_a_vendor_message: "ベンダーを選択してください。",
    product_description_header: "{product} のご紹介",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "請求数量 · {count} {unit}",
    estimated_total: "合計（概算）",
    enter_area: "幅と長さを入力してください",
    enter_volume: "幅・長さ・高さを入力してください",
    check_dimensions: "マークされた寸法を確認してください",
    minimum_size: "最低請求数量 · {count} {unit}",
    invalid_dimension: "{range} {unit}の範囲で入力してください",
    min_dimension: "{min} {unit}以上",
    max_dimension: "{max} {unit}以下",
    size_unavailable: "このサイズは購入可能な数量の範囲外です。寸法を確認してください。",
    update_size: "カートのサイズを更新",
    waiting_for_availability: "空き状況を待っています",
    inform_me_when_available: "これを待っていますか？",
    pay_buy: "支払いと購入",
    quantity: "カウント",
    quantity_in_basket: "カート内のアイテム",
    count_unit: "バツ",
    remove: "削除する",
    add_to_basket: "カートに追加",
    buy: "買う",
    subscribe_now: "今すぐ購読する",
    unsubscribe: "購読を解除する",
    select_a_subscription_plan: "まずはプランを選んでみましょう！",
    manage_subscriptions: "サブスクリプションを管理する",
    notifications: {
      inform_add_success: "利用可能になり次第お知らせします。",
      inform_remove_success: "順番待ちリストから削除されました。",
    },
    zip_pin_input: "郵便番号 / PIN",
    zip_pin_not_available_msg: "この地域では利用できません！",
    zip_pin_placeholder: "郵便番号/PINコードを選択...",
    sales_location: "どちらからご購入ですか？",
    sales_location_country: "国",
    sales_location_state: "都道府県・州",
    sales_location_postal: "郵便番号",
    sales_location_use: "この地域を使用",
    sales_location_saved: "地域を選択しました",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "レビュー",
    spec: "スペック",
    comments: "コメントコメント",
    price: "価格",
    rate: "レート",
    comment: "コメント",
    warranty: "保証",
    return_policy: "返品規則",
    guide: "ガイド",
    shipping: "運送",
    related_products_title: "関連製品",
    related_categories_title: "コレクションから発見する",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "注文履歴",
      profile: "私のプロフィール",
      favorites: "お気に入りのアイテム",
      gift_cards: "ギフトカード",
      return_requests: "返品された注文",
      basket: "ショッピングカート",
    },
    user_menu: {
      my_shops: "マイストア",
      go_to_admin: "{shop_name}を管理する",
      exit_from: "ログアウト{shop_name}",
      logout_failed: "ログアウトできませんでした。もう一度お試しください。",
      chips: "{chips} チップ",
    },
    login_to_shop: "ストアにログイン",
    login_to_shop_short: "ログイン",
    item_in_basket_message: "{count}点の商品がカートに入っています。",
    search_title: "ストア{shop_name}で検索",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "カート",
    basket_is_empty: "あなたのカートは空です。",
    total_price: "合計",
    view_basket: "あなたのカート",
    more: "もっと ...",
    accept_and_pay: "チェックアウト",
    items: "アイテム",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "拒否されました",
    table: {
      code: "注文コード",
      reserved: "日にち",
      delivery_state: "配送状況",
      price: "合計金額",
      status: "支払い状況",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "注文コード",
      items: "アイテム",
      reserved: "日にち",
      delivery_state: "最新の状況",
      price: "合計金額",
      status: "支払い状況",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "ギフトカード",
      comments: "コメントコメント",
      favorites: "お気に入り",
      return_requests: "戻り値",
      addresses: "住所",
      profile: "プロフィール",
      orders: "注文",
      wallets: "ウォレット",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "マイウォレット",
    subtitle: "対象条件を満たし、キャッシュバックプログラムが有効な場合、注文金額の一部がウォレットに付与されます。この残高は次回の購入に利用できます。"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'マイウォレット残高',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "注文",

    hero: {
      placed: "{date}に注文",
      items: "{count}点 | {count}点",
      track: "荷物を追跡",
      cancel_countdown: "この注文がキャンセルされるまでの残り時間：",
      pay: { title: "お支払いを完了してください", lead: "ご注文は保存されています。今すぐお支払いいただくと、販売者に送信されます。" },
      review: { title: "ご注文を受け付けました", lead: "販売者がご注文を確認中です。まもなく確定されます。" },
      confirmed: { title: "注文確定", lead: "販売者がご注文を確定しました。まもなく準備を開始します。" },
      preparing: { title: "ご注文を準備中です", lead: "販売者がご注文の商品を準備しています。" },
      sent: { title: "お届けに向かっています", lead: "ご注文の商品を発送しました。下記の追跡情報で配送状況をご確認ください。" },
      pickup: { title: "受け取り準備完了", lead: "ご注文の商品は受け取り場所でお待ちしています。" },
      pickup_action: "受け取りの詳細",
      delivered: {
        title: "配達完了",
        lead: "ご注文が完了しました。お買い上げありがとうございました。",
        lead_dated: "ご注文の商品は{date}に配達されました。",
        lead_return: "対象商品は{date}まで返品できます。",
      },
      cancelled: { title: "注文キャンセル済み", lead: "この注文はキャンセルされました。" },
    },

    credit_notes: {
      title: "返金明細書",
      invoice: "元の請求書",
      issued: "発行日：{date}",
      full: "全額返金",
      partial: "一部返金",
      preview: "PDFを表示",
      preview_named: "返金明細書 {number} のPDFを表示",
      download: "PDFをダウンロード",
      download_named: "返金明細書 {number} のPDFをダウンロード",
      unavailable: "返金明細書を読み込めませんでした。",
      denied: "この注文へのアクセス方法では返金明細書を表示できません。",
      pdf_unavailable: "このPDFを開けませんでした。もう一度お試しください。",
      retry: "再試行",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "支払い",
      payment_waiting: "入金待ち",
      payment_completed: "有料",
      table: {
        title: "タイトル",
        amount: "額",
        description: "説明",
      },
      total_payment: "払込金額",
      discount: "割引",
      discount_code: "ディスカウントコード",
      delivery_fee: "輸送費",
      delivery_fee_after: "配達は支払われません",

      total_price: "アイテムの合計価格",
      total_items_discount: "アイテム割引",
      total_price_after_offers: "オファーを適用した後の合計",
      total_order_price_before_tax: "税引き前の合計価格",

      buyer_payment: "購入者の支払い額",

      payment_is_in_require_capture_message:
        "お支払いは受領しましたが、まだ売上確定されていません。",
      settle_the_earlier_bill_first: "先に以前の請求を精算してください！",
      total: "合計",
      invoice_pdf: "請求書をダウンロード（PDF）",
      details: "支払いの詳細",
      subscribed: "サブスクリプション有効",
      unsubscribed: "サブスクリプション解約済み",
      not_paid_yet: "未払い",
      cash_review_pending: "現金でのお支払いを確認中です",
      by_subscription: "サブスクリプションで支払い",
      portal: "サブスクリプションを管理",
      portal_note: "請求履歴、現在のプラン、保存済みの支払い方法。",
    },
    billing: {
      title: "請求先情報",
      tax_id: "納税者番号",
    },
    chat: {
      empty: "この注文についてご質問がありますか？こちらから販売者にメッセージを送れます。",
      placeholder: "販売者へのメッセージを入力",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "お客様のご来場なし",
      your_timezone: "あなたのタイムゾーン",
      provider_time: "サービス提供者の現地時間",
      add_to_calendar: "カレンダーに追加",
      appointment_reminder: "予約の1時間前にメールで通知する",
      title: "サービスの進捗",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "返品リクエスト",
    },
    files: {
      scan_note: "ダウンロードしたファイルは、開く前にウイルス対策ソフトでスキャンしてください。",
      count: "ファイル{count}件 | ファイル{count}件",
      contact: "ストアに問い合わせる",
      paused: "ダウンロードは一時停止中です。",
      paused_until: "ダウンロードは{date}まで一時停止中です。",
      paused_note: "ファイルは安全に保管されており、注文はアカウントに残ります。ストアにお問い合わせください。",
      paused_until_note: "ストアのダウンロード枠を現在使い切っています。ファイルは安全に保管されており、注文はアカウントに残ります。早めにファイルが必要な場合は、ストアにお問い合わせください。",
      paused_list_note: "早めにファイルが必要な場合は、ストアにお問い合わせください。",
      gone: "このファイルは現在ご利用いただけません。",
      gone_note: "ストアにお問い合わせください。注文と領収書はアカウントに残ります。",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "注文の撤回",
      withdrawn: "この注文は撤回されました。",
      until: "{date}までこの注文を撤回できます。",
      expired: "この注文の撤回期間は終了しました。",
      expired_on: "この注文の撤回期間は{date}に終了しました。",
      no_auto_refund:
        "この支払い方法は自動返金に対応していません。販売者にお問い合わせください。",
      action: "注文を撤回",
      confirm_title: "注文の撤回を確認",
      confirm_message:
        "この操作により、支払い済み金額の全額自動返金がリクエストされます。注文が未発送の場合は、自動的にキャンセルされます。",
      confirm_check:
        "この注文を撤回し、全額返金をリクエストすることを確認します。",
      confirm_action: "撤回を確定",
      submitted: "注文の撤回を送信しました。",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "配達",
      subtitle: "バイヤー情報",
      confirm_received_action: "製品の領収書を確認する",
      confirm_received_info:
        "注文を受け取ったら、確認ボタンをクリックします。必要に応じて、確認を受け取った場合に紹介を送信できます。",
      confirm_title: "ご注文の商品は届きましたか？",
      confirm_pickup_title: "ご注文の商品を受け取りましたか？",
      confirm_auto: "確認がない場合は、{when}に自動で完了します。",
      Recipient: "受信者",
      bill: "請求書",
      name: "名前",
      tel: "電話",
      email: "Eメール",
      country: "国",
      state: "州",
      city: "街",
      address: "住所",
      building_no: "ビル番号",
      unit_no: "ユニット番号",
      postal_code: "郵便番号",
      description: "説明",
      order_delivered: "注文は配達されました。",
      delivery_time: "納期",
      tracking_code: "トラッキングコード",
      tracking_url: "URLの追跡",
      copy: "コピー",
      copied: "コピーしました",
      track_carrier: "配送業者のサイトで追跡",
      delivered_on: "{date}に配達済み。",
      picked_up_on: "{date}に受け取り済み。",
      cancelled_before_ship:
        "この注文は発送前にキャンセルされました。商品は配送されません。",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "配送状況",
        pickup_title: "受け取り状況",
        carrier: "配送業者",
        service: "配送サービス",
        courier: "ストアの配達員",
        store: "ストアによる配送",
        call_courier: "配達員に電話",
        waiting: "注文が発送されると、ここに追跡情報が表示されます。",
        waiting_pickup:
          "ご注文の受け取り準備ができると、ここに表示されます。",
        placed: "注文済み",
        scheduled: "集荷予定",
        sent_service: "{carrier}に引き渡し済み",
        sent_courier: "配達員に引き渡し済み",
        sent_store: "{seller}が発送",
        ready: "受け取り準備完了",
        ready_note: "ご注文の商品は受け取り場所でお待ちしています。",
        transit: "輸送中",
        transit_service:
          "{carrier}がお荷物を輸送中です。配送業者の最新のスキャン情報がここに表示されます。",
        transit_courier: "{carrier}がご注文の商品をお届けに向かっています。",
        transit_store:
          "この注文は{seller}が直接配送します。この配送方法ではリアルタイム追跡はできません。",
        scan: "配送業者の更新情報",
        cod_paid: "配達時に代金を受領",
        delivered: "配達完了",
        delivered_note: "受取人に引き渡し済み",
        picked_up: "受け取り済み",
        picked_up_note: "受け取り場所で受け取り済み",
        returned: "販売者に返送済み",
        returned_note: "荷物は返送され、お届けできませんでした。",
        canceled: "配送キャンセル",
        canceled_note: "販売者または配送業者がこの配送をキャンセルしました。",
        next_delivery: "配送",
        next_pickup: "受け取り",
      },

      notifications: {
        confirm_delivery: "ご注文が確定しました。",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "商品の独創性の保証",
      return: "戻る",
      return_item: "商品を返品",
      customized: "カスタマイズ済み",
      waiting_confirm: "販売者によるこの商品の確認待ち",
      returnable_until: "{date}まで返品可能",
      return_requested: "返品リクエスト済み",
      view_request: "リクエストを表示",
      table: {
        product: "商品名",
        count: "カウント",
        unit_price: "単価",
        total_price: "合計金額",
        discount: "割引",
        final_price: "最終価格",
        returned: "戻ってきた",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "戻る",
    count_input: "返品数",
    count_input_message: "何個返品しますか？",
    reason_input: "返却理由",
    reason_input_message: "このアイテムを返品する理由を選択してください。",
    note_input: "説明",
    note_input_hint: "返品の理由を説明してください..",
    note_input_message:
      "必要に応じて、このアイテムを返品する理由を説明してください。",
    media_message:
      "ここに製品の画像、音声、またはビデオをアップロードして、製品のステータス情報のサポートを強化できます。ファイルを選択すると、自動的に送信および確認されます。",
    video: "ビデオ",
    voice: "声",
    add_action: "返品リクエストを送信する",
    notifications: "返品リクエストは正常に登録されました。",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "注文",
    info: {
      title: "購入した仮想製品",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "私の個人情報",
    name: "名前",
    email: "Eメール",
    tel: "電話",
    identity: "認証",
    success_kyc: "検証済みKYC",
    no_kyc: "KYCなし",
    club: "ユーザーレベル",
    subscription: "ニュース購読",
    leave_shop: "このストアを離れて、すべての顧客レベルを削除します",
    leave_shop_action: "店を出る",
    edit_personal_info: "個人情報を編集する",
    leave_dialog: {
      title: "店を出る",
      message:
        "このストアの購読を解除しても、注文情報とレコードは削除されません。",
      action: "離れる",
    },
    notifications: {
      leave_success: "店を出る",
    },
    club_table: {
      discount: "割引",
      limit: "制限",
      currency: "通貨",
      free_shipping: "送料無料",
    },

    my_profile: {
      title: "マイプロフィール",
      subtitle: "これはストアで使用する私の顧客プロフィール情報です。",
      edit_action: "プロフィールを編集"
    },
    subscribe_status: {
      subscribed: "メールで最新ニュースやプロモーションを受け取るよう登録しています。",
      unsubscribed: "メールでニュースやプロモーションを受け取る登録はしていません。"
    },
    my_club: {
      subtitle: "私のクラブレベルとその特典です。"
    },
    kyc: {
      subtitle: "これは私のグローバル本人確認情報です。"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "予約時の前払い金",
    deposit_preview: {
      now: "今支払う前払い金",
      confirms: "販売者が確定",
      manual: "自動決済はありません",
      later: "確定後にお支払い",
      note: "前払い金は合計金額から差し引かれます。残額は注文ページからお支払いください。",
      refunds: "前払い金の返金",
      rate: "前払い金の{percent}%",
      kept: "販売者が受け取る金額",
    },
    service_balance: "販売者の確認後に支払う残額",
    service_cancel_refund: "キャンセル時の返金額",
    service_no_show_refund: "無断不参加時の返金額",
    service_other_refund: "その他のお支払いは全額返金されます。",
    service_deposit_separate: "前払いが必要なサービスは別にご注文ください。",
    vendor_service_contact_notice: "この注文を担当する販売者は、メールアドレスのほか、入力されたお名前や電話番号を確認できます。",
    order_summary: "注文内容",
    bill_unavailable: "合計金額を計算できませんでした。",
    retry_bill: "もう一度試す",
    title: "ショッピングカート",
    total_price: "合計金額",
    shipping: "輸送費",
    free_shipping: "送料無料",
    shipping_not_pay: "含まれていない",
    total_discount: "合計割引",
    customer_club: "クライアントクラブ会員",
    customer_club_discount: "会員割引",
    final_price: "最終的な支払い",
    lead_time: "準備時間",
    lead_time_unit: "時間",
    receive_time: "希望納期",
    select_time: "配達時間を選択",
    no_select_time: "できるだけ早く",
    transportation_type: "配送タイプ",
    days_input: "配達日",
    days_input_label: "日々",
    days_input_no_data: "少なくとも1日を選択してください",
    time_input: "納期",
    time_input_label: "での配達",
    time_input_label_no_data: "少なくとも1つの時間間隔を選択してください",
    support_cod: "代金引換",
    not_support_cod: "ローカルで支払うことができません！",
    final_confirm_action: "最終注文確認",
    pay_and_complete_action: "今払う",
    pre_confirm_service: "リクエストを送信",
    cross_selling_discount: "コレクション割引",

    errors: {
      no_address: "ご注文の配送先住所を選択してください。",
      no_phone: "入庫を調整するための連絡先番号を入力します。",
      select_billing_country: "請求国を選択してください",
      select_billing_state: "課税地域を選択してください",
    },
    same_billing_address: "受取人情報と同じ請求情報",
    invoice_recipient: "請求書の宛先",
    same_billing_address_desc:
      "請求先住所は配送先住所と同じです。",
    custom_billing_info: "別の請求情報",
    custom_billing_info_desc:
      "TAX 番号を入力し、請求先として別の住所を設定できます。",
    basket_empty: "バスケットが空です",
    browse_products: "買い物を続ける",
    extra_shipping_count: "{count}個の荷物をお届けします。",
    select_location_error:
      "地図上で貨物の受け取り場所を見つけ、地図の中央にあるインジケーターをクリックして、受取人の正確な住所を確認します。",

    billing_business_desc: "納税番号のあるビジネスアカウントです。",
    billing_personal_desc: "個人アカウントです。",
    business_vat: {
      enter_details: "請求先情報を入力",
      street_address: "住所（番地）",
      number_hint: "EU VAT（付加価値税）の確認には、国コードの接頭辞を含めてください。",
      verification_details:
        "確認を行うと、VAT番号と事業者情報がEUのVAT情報交換システム（VIES）に送信されます。",
      verify: "VAT番号を確認",
      complete_details: "確認するには、登録済みの事業者名と請求先の住所をすべて入力してください。",
      verified: "VAT番号と事業者情報が確認されました。この注文には通常の税規則が適用されます。",
      reverse_charge: "VAT番号が確認されました。この注文の対象商品にはリバースチャージ方式が適用されます。",
      invalid: "VAT番号を検証できませんでした。番号と国を確認してください。通常の税規則が適用されます。",
      unavailable: "VAT番号の確認は一時的にご利用いただけません。通常の税規則が適用されます。",
      identity_unconfirmed: "VIESでこの事業者情報を確認できませんでした。登録名と住所を確認してください。通常の税規則が適用されます。",
      not_eligible: "この注文はEU VATの確認対象外です。通常の税規則が適用されます。",
      save_failed: "請求先情報の変更を保存できませんでした。",
      retry_save: "もう一度保存",
    },
    removed_items: {
      title: "この注文に含まれない商品",
      hint: "カート内のほかの商品は引き続き購入できます。地域または住所が間違っている場合は、修正すると商品がカートに戻ります。",
    },

    no_billing_title: "課金なし",
    no_billing_desc: "請求先住所は空のままにしておきます。",

    can_pay_cod_message:"この注文は配達時に現金で支払えます。",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "バツ",
    lead_unit: "時間",
    count_input: "カウント",
    edit_add_ons: "オプションを編集",

    price_changed: "価格が変更されました。新しい価格：",
    offer: "{count} xアイテムを{percent}％オフで入手",
    offer_free: "{count}xを無料で入手",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "私の住所",
    subtitle:"保存済み住所をここで確認し、新しい住所を簡単に追加できます。",
    new_action: "新しいアドレス",
    receiver: "受取人",
    address: "住所",
    building_no: "ナンバープレート",
    building_unit: "単位",
    postcode: "郵便番号",
    tel: "電話",
    description: "ノート",

    map: {
      title: "私の住所",
      confirm: "住所登録",
      address_type: "住所",
      receptor_type: "受信者",
    },
    add_dialog: {
      title: "新しいアドレス名",
      message: "新しいアドレスのタイトルを入力します。",
      address_name_input: "住所（必須）",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "返品リクエスト",
    subtitle:"返品リクエストをここで確認できます。返品ポリシーがある商品は、注文ページから返品リクエストを送信できます。",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "ウィッシュリスト",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "私のコメント",
    first_post: "最初の投稿",
    last_edit: "最終編集",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "マイギフトカード",
    add_action: "カードを追加",
    add_card_dialog: {
      title: "ギフトカードを追加する",
      message:
        "カード番号とセキュリティコードを入力します。アカウントにギフトカードが追加されます。",
      card_number_input: "カード番号",
      info: "注：ストアから購入する場合、ギフトカードで支払うオプションが表示されます。このオプションを選択すると、リチャージ残高の金額が注文金額から差し引かれます。",
      add_action: "カード登録",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "製品の比較",
    action_button: "比較",

    /** {@see SComparisonList} **/
    list: {
      no_data: "比較リストに製品は追加されませんでした。",
      price: "価格",
      type: "タイプ",
      brand: "ブランド",
      warranty: "保証",
      variants_comparison: "製品バリエーションを比較する",
      spec: "技術仕様",
      pros: "長所",
      cons: "短所",
      user_review: "ユーザーコメント",
      rating: "評価",
      rating_count: "レビュー数",
      info: "この製品比較表は、次のリンクを送信して友達と共有したり、このリンクを保存して後でアクセスしたりできます。",
      copy_action: "比較リンクをコピー",
      check_list: ["はい", "もっている"],
      cross_list: ["いいえ", "していません"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "オリジナルのみ",
    only_has_discount: "割引のみ",
    price_range: "価格帯",
    brands: "ブランド",
    main_shop_page: "メインページを保存",
    home: "家",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "{user}様、この製品を購入しました。この商品についてどう思いますか？",
    notification: {
      title: "おめでとうございます",
      message: "コメントが記録されました。",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "ブログ",
    add_new_blog: "新しいブログ",
    popular: "人気",
    topics: "トピック",
    suggestions: "提案",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "私たちに関しては",
    terms: "利用規約",
    privacy: "プライバシーポリシー",
    contact_us: "お問い合わせ",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "お問い合わせフォーム",
    name: "名前",
    email: "Eメール",
    phone: "電話",
    message: "メッセージ",
    notifications: {
      success: "メッセージが送信されました。",
    },
    submitted_title: "お問い合わせいただきありがとうございます。",
    submitted_message:
      "ご連絡いただきありがとうございます。あなたのメッセージは受信され、私たちのチームが現在確認中です。できるだけ早くご対応させていただきますので、今しばらくお待ちいただきますようお願いいたします。お客様のご関心とフィードバックは当社にとって重要であり、可能な限り最高のサポートを提供することに尽力いたします。",
  },
  store_chat: {
    title: "チャット",
    open_chat: "チャットで相談",
    close: "チャットを閉じる",
    write: "メッセージを入力",
    photo: "写真を追加",
    photo_sign_in: "写真を追加するにはログイン",
    photo_invalid: "5 MB以下のPNG、JPEG、WebP形式の写真を選んでください。",
    photo_label: "写真",
    remove_photo: "写真を削除",
    emoji: "絵文字",
    hello: "{name}さん、",
    hello_guest: "こんにちは、",
    help: "ご用件をどうぞ",
    open: "営業中",
    open_until: "営業中（{time}まで）",
    closed: "ただいま営業時間外です",
    closed_until: "営業時間外・営業開始：{time}",
    back_at: "{time}に再開します",
    day_time: "{day} {time}",
    answer_minutes: "通常、数分以内に返信します",
    answer_hours: "通常、1時間以内に返信します | 通常、{count}時間以内に返信します",
    answer_days: "通常、1日以内に返信します | 通常、{count}日以内に返信します",
    answer_morning: "午前中に返信します",
    answer_open: "営業再開後に返信します",
    team: "{names}が対応します | {names}が対応します",
    answered: "{name}さんから返信がありました",
    typing: "入力中…",
    from: "{shop}の{name}",
    about: "{name}について",
    this_product: "この商品",
    order: "注文 {code}",
    quick: "よくある質問",
    conversations: "会話の履歴",
    sign_in: "ログイン",
    sign_in_help: "会話と注文を確認できます",
    fresh: "新しい会話",
    start: "新しい会話を始める",
    end: "会話を終了",
    ended: "会話は終了しました（{day}）",
    rate: "対応はいかがでしたか？",
    rate_help: "評価は{name}さんとチームに共有されます。",
    rate_help_team: "評価はチームに共有されます。",
    thanks: "ありがとうございました！",
    rate_1: "悪い",
    rate_2: "いまいち",
    rate_3: "普通",
    rate_4: "良い",
    rate_5: "最高",
    where: "返信先を教えてください",
    where_help: "返信はこのチャットとメールでお届けします。",
    name: "お名前",
    send_message: "メッセージを送信",
    sent_title: "送信しました",
    away: "ただいま営業時間外です。返信はメールでもお届けします。",
    away_until: "ただいま営業時間外です（営業開始：{time}）。返信はメールでもお届けします。",
    sent: "送信済み",
    not_sent: "未送信",
    retry: "再試行",
    copy_code: "コードをコピー",
    off: "OFF",
    use_in_cart: "カートで使う",
    used: "カートで適用中",
    cart_empty: "先にカートに商品を追加してから、このコードをご利用ください。",
    from_price: "{price}以上で利用可",
    up_to: "最大{price}",
    until: "{date}まで",
    gift_card: "ギフトカード",
    gift_added: "アカウントに追加しました",
    gift_cards: "ギフトカードを見る",
    in_cart: "カートに入っています",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "支払い確認",
      payment_success: "支払いが完了しました。",
      buy_title: "買う",
      pay_by_giftcards: "ご注文はギフトカードで支払われました。",
      free_order: "ご注文は無料です。",
      pay_by_cod: "ご注文は代金引換として追加されました。",
      pay_by_dir:
        "ご注文は正常に追加されました。これで、直接送金で支払い、注文ページに支払い領収書をアップロードできます。",
      pay_title: "支払い",
      qr_code_payment: "支払いQRコードアドレスが作成されました。",
      connecting_to_online_gateway: "オンライン支払いゲートウェイに接続しています。",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "最初に残った",
    title_between_start_end: "最後まで残った",
    title_after_end: "終了した",
    title_no_start_end: "期間なし！",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "注文ごとに1つのギフトを受け取ることができます。",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "クーポンを選択",
    coupon_code: "クーポンコード",
    add_coupon: "クーポンを追加",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "アボカドフォームが有効になっていません！",
    last_update: "最後の更新：",
    step1:
      "1.注文する製品の名前と詳細を入力し、[追加]ボタンをクリックします。",
    title_plc: "製品の名前を入力します。",
    description_plc: "製品の説明は他にもありますか？",
    link_plc: "製品へのリンクはありますか？",
    image: "商品画像",
    image_msg: "必要に応じて商品画像を送信できます。",
    add_item: "アイテムを追加",
    items_list: "リクエストされた製品のリスト",
    currency_msg: "この注文の金額をこの通貨で支払う必要があります。",
    step2:
      "2.必要なアイテムをすべて追加したら、注文レビューリクエストボタンをクリックします。この段階で、注文を確認し、価格をお知らせします。このリンクをクリックすると、価格と支払いのリンクが表示されます。",
    order_action: "注文登録",
    show_all: "すべて表示する",
    show_accepted: "確認済みのアイテムを表示する",
    last_orders: "最近の注文のリスト",
    pending_status: "レビュー中",
    check_now: "注文を確認する",
    add_new_order: "新規注文する",
    pay_online: "オンラインで支払う",
    pricing_not_completed_message:
      "ご注文は審査中です。ご注文はまもなく確認され、価格が設定され、注文を支払うことができるようになります。",

    select_address_message:
      "住所を入力してください。注文を送信できます。",

    delete_item_dialog: {
      title: "ショッピングカートからアイテムを削除します",
      message: "このアイテムをカートから削除しますか？",
      action: "はい、削除します",
    },

    notifications: {
      order_success: "ご注文は正常に行われました。",
      delete_success: "アイテムが削除されました。",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "注文の作成",
    message:
      "製品コードをスキャンして、購入する製品のリストを作成します。",

    currency_msg: "支払いたい通貨。",
    order_action: "支払い",
    add_new_order: "新規注文",
    continue_order: "注文を続ける",

    delete_item_dialog: {
      title: "ショッピングカートからアイテムを削除します",
      message: "このアイテムをカートから削除しますか？",
      action: "はい、削除します",
    },
    notifications: {
      order_success: "ご注文は正常に行われました。",
      delete_success: "アイテムが削除されました。",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "領収書の画像をアップロードします。",
    upload_payment_receipt_done:
      "✔領収書の画像は既にアップロードされています。承認されるまでお待ちください。変更する必要がある場合は、前の画像を新しい画像に置き換えることができます。",
    public_form_title: "送金の口座情報",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "やることリスト",
      message: "やりたい仕事のタイトルを指定し、購入者にそれがどこまで進んだかを知らせます。",
    },
    booking: {
      title: "予約/予約",
      message: "この注文は指定された時間に処理されます。お客様は希望の期間を選択しました。選択した期間に変更を加える場合は、お客様に知らせてください。",

      selected_checkin: "顧客による選択されたチェックイン",
      selected_checkout: "顧客による選択されたチェックアウト",
      change_days_question:
        "お客様が選択した日中に変更する必要がありますか？",
      show_calendar: "注文のカレンダーを表示する",
    },
    pricing: {
      title: "価格設定",
      message: "このサービスにはいくらかかりますか？",
    },
    subscription: {
      title: "サブスクリプション",
      message:
        "このサービスを毎日購入することで、サブスクリプション期間を選択できます。すでに入力したデフォルト値を変更するかどうかを購入者に知らせてください。",
      duration: "サブスクリプション期間",
    },
    charge: {
      title: "充電",
      message:
        "このアイテムの料金を指定しました。お客様が購入した商品の請求額を変更することができます。",
      charge: "充電",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "アクセス確認待ち…",
    no_access_message:
      "残念ながら、あなたは私たちの店にアクセスできません。<br/>お問い合わせください。",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "シェアオーダー",
    title: "この注文を他のユーザーと共有します。",
    message:
      "これは安全なリンクです。知っている人だけに共有してください。このリンクを知っている人は誰でも、注文を複製して、選択した住所を確認できます。現在のカートに関する情報が含まれます。",
    valid_period: "このリンクは 48 時間後に期限切れになります。",
    import_order_action: "輸入注文",
    retrieve_dialog_title: "外部注文を取得する",
    address_included: "かごのアイテムを共有 + アドレス",
    address_excluded: "かごのアイテムのみを共有する",
    shared_cart_title: "共有されたカート",
    shared_cart_help: "商品を確認し、準備ができたらカートに追加してください。",
    shared_cart_quantity: "数量：{count}",
    shared_cart_action: "カートに追加",
    shared_cart_added: "商品をカートに追加しました",
    shared_cart_add_failed: "商品を追加できませんでした。もう一度お試しください。",
    shared_cart_unavailable: "このカートのリンクは利用できません。ストアに新しいリンクを依頼してください。",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "価格",
    inventory: "在庫",
    discount: "割引",
  },

  rating: {
    product_rating_message:
      "この商品は5つ星中{rate}の評価を受け、{rate_count}人が評価しました。",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "探検！",
      same_tags_subtitle: "さらに注目すべき関連アイテムを見つけてください。",
      same_category_subtitle: "このカテゴリでさらに注目すべきアイテムを見つけてください。",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} と一緒に注文",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} のストアを見る",
  },

  login: {
    welcome: "ようこそ",
  },


};
