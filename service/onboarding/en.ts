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
  modern: {
    eyebrow: "Store setup",
    title: "A clear path to your first sale",
    subtitle: "Set up the essentials. Return to any step whenever you need.",
    setup_guide: "Setup guide",
    progress: "Setup progress",
    next: "Next up: {step}",
    complete: "Your store essentials are ready.",
    to_do: "To do",
    step_ai: "Connect AI",
    ai: {
      description: "Run products, orders, content and more from your AI agent, with the access you approve.",
      guide: "Add Selldone MCP to your AI app and sign in with OAuth.",
      status_unknown: "Not checked",
      your_agent: "Your AI agent",
      example_prompt: "Prepare my next product launch.",
      example_action: "Plan · Review · Act",
      products: "Products",
      orders: "Orders",
      content: "Pages & content",
      reports: "Reports",
      choose_agent: "Choose your AI app",
      other_agent: "Other AI app",
      copy_title: "Copy your store’s MCP address",
      server_url: "MCP server URL · OAuth",
      copy_url: "Copy URL",
      copied: "Copied",
      copy_fallback: "Copy wasn’t available. The address is selected for manual copying.",
      local_url: "This local address is for development. Cloud AI apps need your publicly reachable Selldone server address.",
      loading: "Loading your MCP address…",
      unavailable: "MCP address unavailable. Refresh to try again.",
      add_title: "Add Selldone to {provider}",
      add_chatgpt: "Add a custom MCP server in ChatGPT. Paste the address, select OAuth and install the connection.",
      add_claude: "Open Customize → Connectors in Claude. Add a custom connector and paste the address.",
      add_custom: "In an MCP-compatible app, add a remote server with this address and choose OAuth authentication.",
      provider_guide: "{provider} setup guide",
      authorize_title: "Sign in. Approve. Start asking.",
      authorize_description: "Sign in to Selldone and approve the requested access. Then ask your agent to work on this store.",
      connected: "Your account has an active AI connection for this store.",
      check_connection: "Connected in your AI app? Refresh to check this step.",
      refresh_error: "Connection status couldn’t be refreshed. Try again.",
      refresh: "Check connection",
      manage: "Manage AI connections & permissions",
      layout_title: "Send your first prompt",
      layout_description: "Paste this into your connected agent. It asks about your business, builds a custom layout from the official Selldone storefront, deploys it to Selldone, assigns it to this store and connects your own domain.",
      layout_prompt_label: "Prompt for your AI agent",
      layout_prompt: `Connect to my Selldone shop {shop} through MCP using OAuth.

I want you to create a custom storefront layout designed for my business. Before you start, ask me what my business is: what I sell, who my customers are and the style I want. Wait for my answers.

Then clone the official Selldone storefront from https://github.com/selldone/storefront and read the repository’s AI agent instructions first. Design a polished, responsive and accessible layout for my business, using my real catalog and shop settings. Keep the cart, checkout, customer accounts and localization working.

Test the shopping flows and show me a preview. After I approve it, deploy the layout to Selldone using the repository’s documented publishing workflow, then assign it to my shop {shop} in Selldone through the Selldone MCP, as the shop’s default storefront layout.

Finally, ask me for my own domain. Add it to my shop {shop} through the Selldone MCP, tell me exactly which DNS records to set at my domain registrar, and check the connection until the domain is live.`,
      copy_prompt: "Copy prompt",
      prompt_fallback: "Copy wasn’t available. The prompt is selected for manual copying.",
      layout_repo: "Official storefront on GitHub",
      offer_eyebrow: "Free for a limited time",
      offer_badge: "Free",
      offer_title: "Your custom layout is on us",
      offer_body: "Create one custom layout and assign it to as many of your stores as you want, free of charge. This offer is available for a limited time.",
      offer_layout: "1 custom layout",
      offer_stores: "Unlimited stores",
      offer_hosting: "Hosted by Selldone",
      offer_more: "Need more layouts? Just subscribe to Premium for $8 a month.",
      offer_premium: "See Premium",
    },
    plan: {
      eyebrow: "Your path to the first sale",
      progress: "{done} of {total} required steps done",
      progress_note: "Do each step yourself, hand it to your AI agent, or let the Selldone team do it.",
      all_done: "Every required step is done. Your store is ready for its first sale.",
      goal: "First sale",
      goal_label: "Goal",
      goal_reached: "Sales in this period",
      next_up: "Next up · Step {step}",
      copy_ai: "Copy the AI prompt",
      copied_ai: "Prompt copied",
      expert_short: "Or let Selldone do it",
      step_of: "Step {step} of {total} · {stage}",
      about: "About {time}",
      done_when: "Done when {rule}",
      set_up_here: "Set it up here",
      ai: "Ask your AI agent",
      fastest: "Fastest",
      ai_connected: "Your AI agent is connected. Paste the prompt in a new chat.",
      ai_not_connected: "Connect your AI agent in step 1, then paste the prompt.",
      copy_fallback: "Copy wasn’t available. The prompt is selected for manual copying.",
      expert: "Let Selldone do it",
      mark_done: "Mark as done",
      marked: "Marked done by you",
      undo: "Undo",
      manual_note: "Selldone can’t check this step automatically. Mark it done when you finish.",
      status: {
        done: "Done",
        next: "Next",
        todo: "To do",
        optional: "Optional",
        checking: "Not checked",
      },
      previous: "Previous: {step}",
      next: "Next: {step}",
      previous_short: "Previous",
      next_short: "Next",
      path_title: "How to finish this step",
      path_progress: "{done} of {total} done",
      ai_branch: "Or let your AI agent do all of it",
      more: "+{count} more",
      position: "{step} of {total}",
      migration: "Move from another platform",
      learning: "Guides and videos",
      scene: {
        connected: "Connected · {count} active",
        not_connected: "Not connected yet",
        not_checked: "Not checked yet",
        you: "Your store",
        customers: "Customers",
        other_stores: "Other stores",
        suppliers: "Suppliers",
        vendors: "Vendors",
        marketplace: "Your marketplace",
        branches: "Your branches",
        ship_direct: "You ship each order directly",
        pay_with: "Pay with",
        standard: "Today: Selldone standard",
        own_layout: "Your own layout",
        categories: "Your categories",
        policies: "What customers read",
        addresses: "Your store addresses",
        cart: "Cart",
        checkout: "Checkout",
        order: "Order",
      },
      now: {
        not_set: "Not set",
        none: "None yet",
        unavailable: "Current setup status unavailable",
        on: "On",
        off: "Off",
        returns: "Returns",
        returns_days: "Within {days} days",
        gdpr: "GDPR consent",
        domains_count: "{enabled} of {total} connected",
      },
      stages: {
        build: "Set up your store",
        design: "Design your store",
        catalog: "Add what you sell",
        paid: "Get ready to sell",
        launch: "Launch",
      },
      links: {
        manage_ai: "Manage AI connections",
        store_info: "Edit store information and logo",
        theme: "Choose your theme and colors",
        business_model: "Business model settings",
        products: "Open your products",
        categories: "Manage categories",
        gateways: "Connect a payment gateway",
        currencies: "Set your currencies",
        warehouse: "Set your warehouse address",
        shipping: "Add delivery methods",
        terms: "Edit your terms page",
        privacy: "Edit your privacy page",
        domain: "Domain settings",
        open_store: "Open your store",
        orders: "See your orders",
        visibility: "Store visibility",
        discount: "Create a discount code",
        layout: "Change your storefront layout",
      },
      steps: {
        ai: {
          title: "Connect your AI agent",
          why: "Let ChatGPT, Claude or another agent do setup work for you, within the access you approve.",
          time: "3 min",
          rule: "an AI agent is connected to this store",
          prompt: "Use the Selldone MCP for my shop {shop}. Look at my store and tell me the three most important things to finish before my first sale. Then offer to do them with me, one at a time.",
          today_title_on: "Your AI agent is connected",
          today_title_off: "No AI agent is connected yet",
          today_title_unknown: "Your AI connection isn't checked yet",
          now: "Your AI connections today",
        },
        model: {
          title: "Business model",
          why: "Tell Selldone what you sell and how, so checkout, delivery and taxes fit your business.",
          time: "2 min",
          rule: "a business model is selected",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me what I sell (physical goods, digital files, services or subscriptions), where my customers are and how orders reach them. Recommend the right business model and set it after I agree.",
          today_none_title: "No business model yet",
          today_none: "Choose one so checkout, delivery and taxes fit your business.",
          nodes: {
            how: "Choose how you sell",
            what: "Choose what you sell",
          },
          now: "Your business model today",
        },
        brand: {
          title: "Brand & store details",
          why: "Your name, logo and colors are the first things customers see and trust.",
          time: "5 min",
          rule: "your store logo and theme colors are set",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me for my store name, a one-line description, my logo and my brand colors. Update the shop name, description, logo, colors and contact details, and show me the changes before you save them.",
          today: "This is how your store's name, logo and colors appear to customers.",
          state_logo: "{title}, with your logo",
          state_no_logo: "{title}, no logo yet",
          state_colors: "{count} brand colors set",
          nodes: {
            info: "Add your store name and logo",
            colors: "Pick your brand colors",
          },
          now: "Your branding today",
        },
        layout: {
          title: "Your custom layout",
          why: "A layout made for your brand makes the store feel like yours. Your first custom layout is free for a limited time.",
          time: "15 min",
          rule: "a custom or official layout is your store default, or you mark it done",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me what my business is, who my customers are and the style I want. Then clone https://github.com/selldone/storefront, design a custom layout for my business and show me a preview. After I approve it, deploy it to Selldone and assign it to my shop as its default layout.",
          today_title_standard: "Your store uses the Selldone standard layout",
          today_title: "Your store uses {name}",
          today_standard: "Every new store starts with this look. A custom layout replaces it on every page with a design made for your brand.",
          today_custom: "Customers see this layout on every page of your store.",
          design_state: "Your AI agent builds it from the official Selldone storefront, with your real products.",
          review_state: "Customers see no change until you approve it.",
          assign_state: "Today: {layout}",
          nodes: {
            design: "Design your layout",
            review: "Review the preview",
            assign: "Make it your store's layout",
          },
          now: "Your storefront layout today",
        },
        products: {
          title: "Add your first products",
          why: "A store needs something to buy. Start with your best sellers; you can add the rest later.",
          time: "10 min",
          rule: "your catalog has at least one non-sample product",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me for my products: a spreadsheet, photos or a short description of each item. Create them with clear titles, descriptions, prices, stock and images. List everything for my review, then publish.",
          today_title: "{count} products",
          today_none_title: "No products of your own yet",
          today: "This count includes draft products.",
          today_none: "Add your first product to your catalog.",
          nodes: {
            add: "Add your products",
          },
          now: "Your products today",
        },
        catalog: {
          title: "Organize your catalog",
          why: "Categories and filters help customers find the right product quickly.",
          time: "5 min",
          rule: "you mark your categories as ready",
          prompt: "Use the Selldone MCP for my shop {shop}. Review my products and propose categories and filters that make them easy to browse. Create them and move each product into the right category after I approve.",
          today_title: "{count} products to organize",
          today: "Categories and filters help customers find the right product quickly.",
          scene_products: "{count} products",
          group_state: "{count} categories",
          nodes: {
            group: "Group your products into categories",
          },
          now: "Your catalog today",
        },
        payments: {
          title: "Accept payments",
          why: "Choose how customers pay you: cards, wallets, bank transfer or cash on delivery.",
          time: "10 min",
          rule: "an online gateway is enabled in live mode for one of your shop currencies",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me which countries and currencies I sell in. Recommend the payment methods my customers use, turn on the ones I choose and walk me through connecting each gateway. I will enter any account keys myself.",
          today_title: "Live online gateways ({online}) · Other methods ({offline})",
          today: "Live checkout methods are enabled in {count} currencies.",
          today_none: "No live checkout method is enabled for your store currencies.",
          state_online: "{count} live",
          state_offline: "{count} on",
          nodes: {
            currencies: "Choose your currencies",
            online: "Enable a live online payment gateway",
            offline: "Add offline payment methods",
          },
          now: "Your payments today",
        },
        shipping: {
          title: "Shipping & delivery",
          why: "Set where you ship from, where you deliver and what it costs. Stores with no products to ship can skip this step.",
          time: "10 min",
          rule: "your products need no shipping, or your warehouse and a delivery method are ready",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me where I ship from, where I deliver and my rates. Add my warehouse address and set up delivery methods with prices and delivery times. Show me a summary before saving.",
          today_title: "Warehouse in {place} · Active delivery methods ({count})",
          today_none_title: "No warehouse address yet",
          today_digital_title: "No shipping needed",
          today_digital: "Your current products can be fulfilled without shipping.",
          today: "Your warehouse address is set to {warehouse}.",
          today_none: "Add the address orders leave from, so delivery prices and times are right.",
          state_delivery: "{count} active",
          nodes: {
            warehouse: "Set where you ship from",
            delivery: "Add delivery methods",
          },
          now: "Your shipping today",
        },
        policies: {
          title: "Store policies",
          why: "Clear return, shipping and privacy pages build trust, and most payment providers require them.",
          time: "5 min",
          rule: "you mark your terms and privacy pages as ready",
          prompt: "Use the Selldone MCP for my shop {shop}. Draft clear return, shipping, privacy and terms pages for my business and country. Show me each page, then publish them and link them in my store footer after I approve.",
          note: "AI drafts are a starting point, not legal advice. Review them before you publish.",
          today_title_days: "Customers can return orders within {days} days",
          today_title_on: "Customers can return orders",
          today_title_off: "Returns are off",
          today: "Customers read these before they buy, and most payment providers ask for them.",
          pages_state: "Mark this step done once it's published.",
          nodes: {
            returns: "Set your return policy",
            terms: "Publish your terms page",
            privacy: "Publish your privacy page",
          },
          now: "Your policies today",
        },
        domain: {
          title: "Your domain",
          why: "Your own address, like yourbrand.com, is easier to remember, share and trust.",
          time: "15 min, plus DNS time",
          rule: "a custom domain is enabled and verified, with HTTPS ready for Selldone hosting",
          prompt: "Use the Selldone MCP for my shop {shop}. Ask me for my domain name, add it to my store and tell me exactly which DNS records to set at my registrar. Then check the connection until it is live.",
          today: "This custom domain is connected to your store.",
          today_none: "You can use your Selldone address while you connect a custom domain.",
          nodes: {
            connect: "Connect your own domain",
          },
          now: "Your store address today",
        },
        test: {
          title: "Place a test order",
          why: "Buy from yourself once to be sure browsing, checkout and order emails all work.",
          time: "5 min",
          rule: "you verify a test order and mark this step done",
          prompt: "Use the Selldone MCP for my shop {shop}. Check my store as a customer would: products, prices, delivery options and checkout settings. List anything that would stop or confuse a buyer, and fix what you can after I approve.",
          today_title: "Checkout starts this period ({count})",
          today: "This counts checkouts started in your selected dashboard date range.",
          check_state: "Find the test order in your orders, then mark the step done.",
          nodes: {
            order: "Place an order in your store",
            check: "Check it in your orders",
          },
          now: "Your checkout activity this period",
        },
        launch: {
          title: "Go live & share",
          why: "Open your store and tell people. First customers usually come from people who already know you.",
          time: "10 min",
          rule: "your store is open to everyone and you confirm you shared it",
          prompt: "Use the Selldone MCP for my shop {shop}. Make sure my store is open to customers and write short launch posts for Instagram, WhatsApp and email that include my store link. If I want to offer a 10% first-order discount, help me set it up.",
          today_title: "Your store is {visibility}",
          today_none_title: "Your store's visibility isn't set",
          today: "{count} items sold in this period.",
          discount_state: "Give your first customers a reason to buy now.",
          nodes: {
            open: "Open your store to everyone",
            discount: "Create a launch discount",
          },
          now: "Your store today",
        },
      },
      tags: {
        optional: "Optional",
        recommended: "Recommended",
        free_layout: "First custom layout free",
      },
    },
    step_customize: "Customize website",
    step_business: "Business model",
    step_products: "Add products",
    step_shipping: "Shipping",
    step_domain: "Add domain",
    step_payments: "Connect payments",
    overview: "Overview & learning",
    overview_description:
      "Your store essentials and setup resources, together in one place.",
    store_address: "Store address",
    shop_info: "Shop information",
    shop_info_description: "Identity, contact details and basic settings.",
    shop_settings: "Shop settings",
    handbook: "Selldone handbook",
    handbook_description:
      "A practical guide to launching your store and making your first sale.",
    video_library: "Video library",
    guide_0:
      "Preview a template, then adjust your brand colors and storefront appearance.",
    guide_1: "Choose how your store receives orders and fulfills them.",
    guide_2:
      "Add your products and categories, or import an existing product sheet.",
    guide_3:
      "Set a dispatch location and configure the delivery methods you offer.",
    guide_4: "Connect your domain and complete its DNS verification.",
    guide_5: "Choose your currencies and connect an online payment gateway.",
    saved_progress: "Your setup progress follows your store settings.",
    back_dashboard: "Back to dashboard",
    business: {
      description:
        "A clear view of how your store receives orders, handles payments and delivers to customers.",
      current_model: "Current business model",
      change_model: "Change model",
      manage_model: "Manage business model",
      review_note: "Review a model before changing your setup.",
    },
    payment: {
      description:
        "Choose your currencies and connect the payment methods your customers use.",
      manage_gateways: "Manage gateways",
      currencies_description: "Choose the currencies used for product prices. Payment options depend on each currency and gateway.",
      online_description: "Connect the online payment providers available for your store.",
      setup_note: "Only an online gateway completes the payment setup step.",
      other_title: "Other payment methods",
      other_description: "Cash on delivery, cash and direct payment.",
      additional_gateways: "+{count} more gateways",
    },
    domain: {
      description: "Connect a domain you own, then verify its DNS settings.",
      empty_title: "Give your shop its own address",
      empty_description:
        "Connect a domain you own. Set up DNS and verify ownership, step by step.",
      connect_domain: "Connect domain",
      connect_another: "Connect another domain",
      ownership_note:
        "Domain enablement and ownership do not confirm HTTPS readiness.",
      flow_label: "Your domain · DNS · Your shop",
      manage_domains: "Manage domains",
      dns_title: "Verify DNS records",
      dns_description:
        "Update the DNS records at your domain provider, then complete the domain connection in Selldone.",
      purchase_note:
        "Need a domain? Buy one from a domain registrar, then connect it here.",
    },
    products: {
      intro:
        "Add products, organize your catalog, or import an existing product sheet.",
      catalog: "Product catalog",
      catalog_description:
        "Physical, virtual, file, service and subscription products.",
      categories: "Categories",
      categories_description: "Help customers find the right product.",
      import: "Excel import",
      import_description:
        "Use the existing importer to upload your product sheet.",
      add: "Add product",
      manage_categories: "Manage categories",
      import_action: "Import products",
      templates: "Download templates",
    },
    shipping: {
      intro:
        "Set your dispatch location and choose how orders reach customers.",
      warehouse: "Warehouse location",
      configured: "Dispatch location configured",
      not_configured: "Choose where orders are dispatched from.",
      delivery: "Delivery methods",
      delivery_description:
        "Carriers, local delivery, pickup and delivery rates.",
      manage: "Manage shipping",
      note: "Shipping options depend on your products and delivery region.",
    },
    migration: {
      intro: "Connect a supported platform or plan your migration with an AI assistant.",
      shopify: "Connect your existing Shopify store.",
      woocommerce: "Connect your existing WooCommerce store.",
      connect_shopify: "Connect Shopify",
      connect_woocommerce: "Connect WooCommerce",
      ai_title: "Migrate with AI",
      ai_description: "Prepare and review a migration with an AI assistant that supports MCP.",
      any_mcp: "Any MCP-capable AI service",
      ai_instructions: "Complete the official source and Selldone sign-in flows yourself. Paste this prompt into your AI assistant, then review its plan before approving changes.",
      mcp_guide: "MCP connection guide",
      copy_prompt: "Copy migration prompt",
      copied: "Copied",
      copying: "Copying prompt…",
      copy_success: "Prompt copied. Paste it into your AI assistant.",
      copy_fallback: "Prompt selected. Copy it manually.",
      view_prompt: "View migration prompt",
      prompt_label: "Migration prompt for the current shop",
      note: "Migration is optional and does not change the six-step completion count.",
      ai_prompt: "I want to migrate an existing store into my Selldone shop {shop}. Start with discovery and a migration plan. Do not change either store yet.\n\n1. Ask me for the source platform and store URL, confirm that I am authorized to migrate it, and clarify the data and scope: products, categories, variants/options, images/files, page content, customers, orders, discounts, inventory, prices/currencies, taxes, shipping and SEO/redirects. Ask what to exclude, approximate volume, priorities and cutover timing. Do not assume every data type can be imported.\n\n2. Guide me to personally complete the official source-platform and Selldone OAuth/MCP sign-in and consent flows. If the source has no approved connector, ask for an authorized official export instead. Never ask me to paste passwords, API keys, access/refresh tokens, cookies or other secrets into chat. Do not migrate customer passwords, sessions or payment credentials. Minimize personal data and do not expose it in logs or summaries.\n\n3. Discover the actual connected tools, permissions and supported capabilities for both systems, including export/import formats, pagination, batch/rate limits and media handling. Verify the connected destination is Selldone shop {shop} and confirm the source identity. Stop on a shop mismatch, denied access or missing capability. Do not invent tools or endpoints or claim a capability without checking it.\n\n4. Read only bounded samples and the destination data needed for the agreed scope. Map source identifiers, SKUs, product types, relationships, currencies, units, locales and inventory to supported Selldone fields. Identify duplicates, existing records, required transformations, unsupported items and potential data loss.\n\n5. Show me a preview and a concrete migration plan: what will be created, updated, skipped or unsupported, estimated counts, batch limits, validation and recovery steps. Ask for explicit approval before any write, overwrite or deletion. Never delete the source store or change domains, activate payments or cut over traffic without separate approval.\n\n6. After approval, work in bounded batches through the available authorized tools. Preserve stable source identifiers and mappings, avoid duplicates, make retries idempotent, checkpoint progress and respect tenant permissions and rate limits. Handle media through supported storage/import tools. Stop and report errors instead of silently dropping data or expanding the approved scope.\n\n7. Reconcile actual source and destination counts, variants, images, relationships, prices/currencies and inventory. Check representative customer and shopping flows only through authorized read/test previews. Report actual successes, failures, skipped/unsupported items and remaining manual steps. Ask me to review the result before the final cutover.",
    },
    customize: {
      intro: "Redesign your storefront, build landing pages, or create a completely new frontend.",
      level_1: "1",
      level_2: "2",
      level_3: "3",
      templates: "Your storefront, your style",
      templates_description: "Preview a template before applying it.",
      browse: "Browse templates",
      templates_gallery: "Templates gallery",
      template: "Landing template",
      premium: "Premium",
      theme: "Brand & theme",
      theme_description: "Colors, fonts and store appearance.",
      theme_action: "Theme settings",
      pages: {
        title: "Build landing pages",
        human_ai: "Human or AI",
        visual_builder: "Visual builder",
        description: "Design pages with the built-in editor, or let AI help you create them. Start with a template and make it your own.",
        open_builder: "Open page builder",
      },
      build_ai: "Build with AI",
      layout: {
        title: "Create a custom layout",
        meta: "No hosting needed",
        description: "Redesign the complete Selldone storefront with one AI prompt. Every storefront feature stays included, and it runs on Selldone servers with no hosting or server to set up.",
        action: "Custom layout guide",
        repository: "Official storefront starter",
      },
      custom: {
        title: "Build your own frontend",
        meta: "Advanced",
        description: "Build a new shopping journey from scratch in your preferred framework. Your AI uses Selldone’s APIs, and you host the frontend yourself, for example free on Cloudflare.",
        action: "Frontend build guide",
        repository: "Custom frontend starter",
      },
      any_framework: "Any framework",
      footer: "One shop. Choose how much you want to customize.",
      tour: "Website tour",
      tour_description: "Explore storefront features and editing workflows.",
      start_tour: "Start tour",
    },
  },
  categories: {
    Baby: {
      title: "Baby, Kids & Toys",
      desc: "Stroller, Toys, Games, Puzzles, Action Figures",
    },
    Health: {
      title: "Health & Beauty",
      desc: "Pharmacy, Wellness, Cosmetic, Fragrance",
    },
    Media: {
      title: "Media & Games",
      desc: "Video Games, Movies, Music, Books",
    },
    Fashion: {
      title: "Clothing, Jewelry, & Watches",
      desc: "Clothing, Shoes, Necklace, Ring, Bracelet, Watch",
    },
    Automotive: {
      title: "Automotive",
      desc: "Car Accessories, Tools, Maintenance",
    },
    Electronics: {
      title: "Electronics",
      desc: "Mobile, TV, Audio Devices, Camera",
    },
    Computers: {
      title: "Computers",
      desc: "Laptops, Desktops, Accessories, Software",
    },
    Household: {
      title: "Household Essentials",
      desc: "Cleaning Supplies, Bathroom, Laundry",
    },
    Garden: {
      title: "Garden & Tools",
      desc: "Outdoor Furniture, Gardening Tools, Plants",
    },
    Food: {
      title: "Food & Groceries",
      desc: "Dairy, Fruit, Prepared Food, Meat, Beverage",
    },
    Handmade: {
      title: "Handmade",
      desc: "Collectibles, Painted Shoes, Sculptures, Glass Art",
    },
    PetSupplies: {
      title: "Pet Supplies",
      desc: "Pet Food, Pet Toys, Pet Care",
    },
    Home: {
      title: "Home & Living",
      desc: "Kitchen Appliances, Home Furniture, Decor",
    },
    Sports: {
      title: "Sports & Outdoors",
      desc: "Exercise, Camping, Bikes, Recreation",
    },
    Stationery: {
      title: "Stationery and Office",
      desc: "Office Supplies, School Supplies, Paper Products",
    },
    Books: {
      title: "Books",
      desc: "Fiction, Non-fiction, Educational, Comics",
    },
    Marketplace: {
      title: "Everything Marketplace",
      desc: "A wide variety of products from multiple categories",
    },
    Other: {
      title: "Other...",
      desc: "Gift Cards, Digital Products, Online Services, Anything",
    },
  },

  partners: {
    title: "{name} is partnering with Selldone",
    subtitle: "in unlocking the next-generation of online businesses.",
    subtitle_official: "Unlock the next-generation of online businesses.",

    checkout: {
      title: "Deal checkout",
      all_deals: "View all deals",
      shops: "Shops included",
      term: "License term",
      lifetime: "Lifetime",
      months: "{count} months",
      total: "Total to pay",
      converted: "Price converted from {price} at the current exchange rate.",
      continue: "Continue to payment",
      secure_payment_by: "Secure payment by",
      unavailable: "Payment is currently unavailable for this deal.",
      after_payment:
        "After payment, create a shop or apply the deal to an eligible existing shop.",
    },

    create_new_shop: "Create a new shop",
    select_a_shop: "Select a shop",
    apply_deal_to: "Apply deal to {shop}",
    notifications: {
      success_apply: "Deal successfully activated!",
    },
  },

  video_titles: {
    working_with_selldone: "Getting started with Selldone (20 min)",
    no_plugins: "Why Selldone works without plugins",
    how_it_works: "What Selldone is and how it works",
    overview: "A quick tour of Selldone",
    printful: "Create a Printful store in 60 seconds",
    printify: "Create a Printify store in 60 seconds",
  },
  name: "Setup",
  overview: {
    title: "Overview",
    subtitle:
      "Gain insight into the Business OS and discover how it can help your business.",
  },

  shop: {
    title: "Zero to Revenue",
    subtitle: "Go to the next level by following these straightforward steps.",
  },

  open_website: "Open my website",

  customize_theme: "Customize Website",
  setup_business: "Setup Business",
  add_product: "Add Products",
  setup_shipping: "Setup Shipping",
  add_domain: "Add Domain",
  add_payment: "Connect Payment",

  product: {
    step1: {
      title: "Option 1. Add manually",
      msg: "You can add physical products, virtual items, files, and services to your store and start selling them.",
      action_on: "Add your first product",
      action_off: "Add more products",
      category:
        "Categories are the masterpiece of your online shopping website compared to others. Make everything categirized and arranged by adding categories and managing with drag & drop.",
      add_category: "Add category",
    },
    step2: {
      title: "Option 2. Add by Excel",
      msg: "Have many products, like 1K, 10K items? Don't worry import all just by one action.",
      import_excel: "Import by Excel",
      download_template: "Download template",
    },
  },
  shipping: {
    step1: {
      title: "Step 1. Set location",
      msg: "At the first step, set your warehouse (origin of shipping). This information is used to calculate the distance, shipping cost, and check to be in the shipping service area.",
      edit_warehouse: "Edit warehouse",
      add_warehouse: "Add your warehouse",
    },
    step2: {
      title: "Step 2. Activate shipping methods",
      msg: "Add at least one shipping method to your store. You can set pricing based on weight, distance, and other parameters. Don't forget to set limits for distance, weight, and size of packages that each shipping service supports.",
      add_delivery: "Add shipping methods",
    },
  },

  domain: {
    buy_domain_step: {
      title: "Step 1. Buy a domain",
      msg: "If you do not have your personal domain yet, it's time to buy your own domain from websites like namecheap.com .",
    },

    set_dns_step: {
      title: "Step 2. Set DNS records",
      msg: "Congratulations, Now all you have to do is configure DNS in your domain service provider and add the domain to your account.",
    },
  },

  payment: {
    step1: {
      title: "Pricing currencies",
      msg: "You can accept money in different currencies, and your shop can support more than one currency for pricing. By the way, if you set your store currency to USD, customers can pay in any currencies like USD, EUR, GBP, etc., to buy from you.",
      manage_currencies: "Manage pricing currencies",
    },
    step2: {
      title: "Accept money",
      msg: "Add cash on delivery, direct money transfer, and other available payment methods in your shop.",
      online_title: "Online payment methods",
      online_msg:
        "Accept payment by cards, new banking applications, buy-now-pay-later, and many other online payment methods.",
      add_online_gateway: "Add an online payment method",
      cod_title: "Cash on delivery payment method",
      cod_msg:
        "Accept payment after delivery of orders. You can confirm cash on delivery payments manually.",
      cash_title: "Cash payment methods",
      cash_msg: "This type of payment is used in Selldone® POS.",
      dir_title: "Direct payment methods",
      dir_msg:
        "You can accept payment by direct money transfer, bank money transfer, and other traditional ways.",
    },
    step3: {
      msg: "Connect Selldone to your Stripe account with just one click in 30 seconds. Currently, we are supporting the auto configuration process by Stripe. Go to your gateway tab, add Stripe, and click the '<b>Auto connect to Stripe</b>' button.",
      my_gateways: "My payment gateways",
    },
  },

  /**
   * @see SShopOnboardingCustomization
   */
  customize: {
    tour: {
      title: "Tour",
      subtitle: "Discover what's possible here that isn't anywhere else.",
      /**
       * @see BShopOnboardingTour
       */
      avocado: {
        title: "Avocado - Sell Without Adding Any Product",
        description:
          "With Avocado, you can offer services or products without predefined prices or details. Create a custom form for your customers to request services or products. Once they submit their request, you can set the price and process the payment. Share the form on your social media, allowing customers to add items, upload images, and submit orders easily.",
        action: "Read About Avocado",
      },
      marketplace: {
        title: "Multi-vendor Marketplace & Auto Payout",
        description:
          "Build a thriving marketplace with Selldone by adding multiple vendors. Vendors can list their products, and you can set a commission rate for each sale. When a customer makes a purchase, the vendor receives the payment directly, manages the order through their dedicated panel, and you earn a commission via the auto payout feature.",
        action: "Auto Vendors Payout",
      },
      business_model: {
        title: "Support Complex Business Models",
        description:
          "Selldone supports both simple and complex business models, allowing you to adapt as needed. Configure everything behind the scenes without installing additional plugins or apps, ensuring seamless transitions and operations.",
      },
      gift_shopping: {
        title: "Product Locations Restriction & Gift Shopping",
        description:
          "Set location restrictions for each product by specifying multiple countries, ZIP codes, and cities. This feature is perfect for creating a personalized gift shopping experience or limiting product availability to specific locations, such as for restaurants.",
      },
    },

    template: {
      title: "Templates",
      msg: "Kickstart your shop with our pre-built templates! Easily diversify by adding multiple pages, each boasting its own unique design.",
      action: "View all templates...",
    },

    colors: {
      title: "Colors & Layout",

      msg: "Looking to tailor your product page and shop layout to better fit your vision? Dive into the theme customization section in your shop and watch the magic unfold effortlessly!",

      action: "Customize Colors & Theme",
    },
  },

  /**
   * @see ShopOnboardingSetupBusinessTab
   */
  business: {
    step1: {
      title: "Business Model",
      msg: "Every business is unique, and often requires more than just a basic online store. Define your revenue model, and we will seamlessly handle the rest for you.",
    },
  },

  migration: {
    title: "Migration",
    shopify: {
      msg: "Switch to Selldone seamlessly from Shopify! Enjoy effortless migration, enhanced features, and cost-effective solutions for your online store.",
    },
    woocommerce: {
      msg: "Seamlessly migrate your WooCommerce products to Selldone in just a few clicks! Enjoy enhanced performance, intuitive design, and top-tier customer support. Upgrade your e-commerce experience now.",
    },
  },
};
