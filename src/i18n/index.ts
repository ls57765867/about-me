import { createI18n } from 'vue-i18n'

const savedLocale = typeof window !== 'undefined' ? window.localStorage.getItem('locale') : null

const messages = {
  en: {
    charging: {
      nav: {
        home: 'Home',
        about: 'About',
        features: 'Pricing',
        station: 'Station',
        support: 'Support',
        login: 'Log in',
        contact: 'Contact Us',
        language: '中文'
      },
      hero: {
        label: 'Fast EV Charging Network',
        title: 'Fueling the Next Electric Era.',
        body: 'Charging that fits seamlessly into your life. We provide intelligent, high-speed power solutions designed for future mobility.',
        cta: 'Find Station',
        displayTitle: 'Digital Display',
        displayBody: 'Navigating the charging process effortlessly with touch interface.',
        speedTitle: 'Fast Charging',
        speedBody: 'Deliver up to 150 kW of power, in under 30 minutes.',
        review: 'Customer Review'
      },
      metrics: {
        premium: 'Premium Locations',
        highPowered: 'High-Powered Chargers',
        dcFast: 'DC Fast Chargers',
        level2: 'Level 2 Chargers',
        reliability: 'Station Reliability'
      },
      about: {
        label: 'About Us:',
        title: 'The Story of VoltPeak.',
        part1: 'was founded on a simple mission: to eliminate range anxiety',
        part2: 'and make electric',
        part3: 'mobility effortless.',
        part4: 'We operate a network of',
        part5: 'high-speed,',
        part6: 'intelligent',
        part7: 'EV',
        part8: 'charging stations.'
      },
      how: {
        label: 'How to Use:',
        title: 'Simple 6 Steps to Power',
        body: 'Charging that fits seamlessly into your life. We provide intelligent, high-speed power solutions designed for the mobility of tomorrow.'
      },
      steps: {
        locate: ['Locate & Navigate:', 'Use the our VoltPeak app to find the nearest best available charging station on our network by using our app or website.'],
        arrive: ['Arrive & Park:', 'Drive up to the station and park your vehicle near charging station, ensuring the charging port is easily accessible with you vehicle.'],
        initiate: ['Initiate Session:', "Tap your payment card, use the VoltPeak app, or input your membership credentials on the station's screen to begin the session."],
        connect: ['Connect Your EV:', "Open your vehicle's charge port carefully, retrieve the connector from the station, and firmly plug charging port into your car."],
        monitor: ['Monitor Status:', "The station's display and the VoltPeak app will show real-time charging progress, the current battery percentage, and the estimated time remaining."],
        unplug: ['Unplug & Go:', 'Once your session is complete, safely unplug the connector, and you are ready to drive. The payment receipt will be sent directly to your app or email.']
      },
      benefitsHeading: {
        label: 'Why Choose Us:',
        title: 'Your Complete Charging Solution.',
        body: "VoltPeak isn't just a charger, it's a commitment to superior service. We combine the fastest technology, a dependable network, and a genuinely user-centric experience to make your transition to electric seamless and worry-free."
      },
      benefits: {
        reliability: ['Reliability Guaranteed', 'Forget broken chargers and wasted trips. Our stations feature proactive diagnostics and 24/7 remote monitoring to ensure maximum uptime, delivering the power you need, exactly when you expect it.'],
        speed: ['Pioneering Fast-Charge Speed', 'Forget broken chargers and wasted trips. Our stations feature proactive diagnostics and 24/7 remote monitoring to ensure maximum uptime, delivering the power you need, exactly when you expect it.'],
        simple: ['The Simplest User Experience', 'Charging should be effortless. From our intuitive mobile app for locating and payment to the simple plug-and-charge interface at the station, we make powering your journey seamless and hassle-free.'],
        location: ['Strategic, Accessible Locations', 'We place our stations where you need them most. Find VoltPeak chargers strategically located at key commercial hubs and major travel routes for optimal convenience and minimal detours.']
      },
      pricing: {
        label: 'Pricing & Plans',
        title: 'The Smartest Charge Per Mile',
        body: 'Memberships, usage-based charging, and business plans designed for different drivers.',
        cta: 'Get Started',
        payg: ['Pay As You Go', ['No commitment', 'Quick-start app pay', 'Standard support']],
        member: ['Monthly Membership', ['Unlimited network roaming', 'Priority support', 'Free idle time']],
        fleet: ['Fleet & Business', ['Volume discount', 'Fleet management tools', 'Premium support']]
      },
      stations: {
        label: 'Find Best Station',
        title: 'Near to your location',
        body: 'Never waste time driving to an occupied station. Locate live map stations and chargers near you.',
        find: 'Find now',
        cards: ['Urban EV Plaza', 'Future Power Hub', 'Wall Mount Bays']
      },
      reviews: {
        label: 'Verified Results',
        title: 'The VoltPeak Community',
        body: 'Real satisfaction from drivers who depend on charging that is nearby, fast, and easy.',
        more: 'More Reviews',
        verified: '5 star verified review',
        roles: ['Urban Commuter', 'Road Trip Driver', 'Family EV Owner'],
        quotes: [
          'I switched to VoltPeak because it was faster at finding known chargers and safer at night.',
          'As a driver who crosses long distances, knowing stations are online makes a huge difference.',
          'I was nervous about my first EV, but VoltPeak made the process feel obvious and calm.'
        ]
      },
      faq: {
        label: 'Got Questions?',
        title: 'Everything You Need to Know',
        body: 'Here is EV charging guidance for people using VoltPeak for the first time.',
        items: [
          ['How long does it take to charge my EV?', 'Most compatible EVs recover a practical daily range in 20 to 40 minutes on high-speed DC chargers.'],
          ['Will VoltPeak chargers work with my car?', 'Stations support common connector standards and the app filters compatible chargers before you arrive.'],
          ['How do your pricing plans work?', 'Choose pay-as-you-go for occasional stops, membership for frequent drivers, or fleet plans for teams.'],
          ['How do I start a charging session?', 'Find a station, park, scan or tap through the app, connect the cable, and confirm your session.'],
          ['What should I do if a charger is not working?', 'Report it in the app or contact support. The station status updates for the next driver.']
        ]
      },
      newsletter: {
        label: 'VoltPeak News',
        title: 'Sign Up to Receive VoltPeak News',
        email: 'Enter your email',
        submit: 'Subscribe Now'
      }
    }
  },
  zh: {
    charging: {
      nav: {
        home: '首页',
        about: '关于',
        features: '价格',
        station: '站点',
        support: '支持',
        login: '登录',
        contact: '联系我们',
        language: 'EN'
      },
      hero: {
        label: '高速电动车充电网络',
        title: '为下一个电动时代蓄能。',
        body: '让充电自然融入日常。我们提供智能、高速的能源方案，为未来出行而设计。',
        cta: '查找站点',
        displayTitle: '数字屏显',
        displayBody: '通过触控界面，让充电流程更直观顺畅。',
        speedTitle: '快速充电',
        speedBody: '最高输出 150 kW，30 分钟内完成补能。',
        review: '用户评价'
      },
      metrics: {
        premium: '优选站点',
        highPowered: '高功率充电桩',
        dcFast: '直流快充桩',
        level2: '二级充电桩',
        reliability: '站点可靠性'
      },
      about: {
        label: '关于我们：',
        title: 'VoltPeak 的故事。',
        part1: '创立于一个简单使命：消除续航焦虑',
        part2: '让电动',
        part3: '出行更轻松。',
        part4: '我们运营着一个',
        part5: '高速、',
        part6: '智能的',
        part7: 'EV',
        part8: '充电网络。'
      },
      how: {
        label: '如何使用：',
        title: '6 步完成补能',
        body: '让充电自然融入日常。我们提供智能、高速的能源方案，为明天的出行方式而设计。'
      },
      steps: {
        locate: ['查找并导航：', '使用 VoltPeak App 或网站，找到网络中最近、最合适的可用充电站。'],
        arrive: ['到达并停车：', '将车辆停靠在充电桩附近，确保车辆充电口便于连接。'],
        initiate: ['开始充电：', '刷支付卡、使用 VoltPeak App，或在屏幕输入会员信息即可启动。'],
        connect: ['连接车辆：', '打开车辆充电口，取下充电枪，并稳固插入车辆接口。'],
        monitor: ['查看状态：', '站端屏幕和 App 会显示电量、充电进度和预计剩余时间。'],
        unplug: ['拔枪出发：', '充电完成后安全拔下接口即可出发，账单会发送到 App 或邮箱。']
      },
      benefitsHeading: {
        label: '为什么选择我们：',
        title: '完整的充电解决方案。',
        body: 'VoltPeak 不只是一台充电桩，更是一套可靠服务。我们结合高速技术、稳定网络和以用户为中心的体验，让电动出行更轻松、更安心。'
      },
      benefits: {
        reliability: ['可靠性保障', '告别损坏充电桩和白跑一趟。我们的站点具备主动诊断和 24/7 远程监控，最大化在线率，在你需要时稳定供电。'],
        speed: ['领先快充速度', '告别损坏充电桩和白跑一趟。我们的站点具备主动诊断和 24/7 远程监控，最大化在线率，在你需要时稳定供电。'],
        simple: ['极简使用体验', '充电应该简单自然。从定位、支付到即插即充界面，我们让每一次补能都顺畅无负担。'],
        location: ['便利站点布局', '我们把站点布置在关键商圈和主要出行路线，方便抵达，减少绕路和等待。']
      },
      pricing: {
        label: '价格与套餐',
        title: '更聪明的每公里补能成本',
        body: '按量计费、会员套餐和企业方案，覆盖不同驾驶需求。',
        cta: '立即开始',
        payg: ['即用即付', ['无长期承诺', 'App 快速支付', '标准支持']],
        member: ['月度会员', ['全网络漫游', '优先支持', '免空闲等待费']],
        fleet: ['车队与企业', ['批量优惠', '车队管理工具', '高级支持']]
      },
      stations: {
        label: '查找最佳站点',
        title: '就在你附近',
        body: '无需再开到被占用的站点。实时查看附近地图站点和充电桩。',
        find: '立即查找',
        cards: ['城市 EV 广场', '未来能源站', '壁挂充电区']
      },
      reviews: {
        label: '真实反馈',
        title: 'VoltPeak 用户社区',
        body: '来自真实驾驶者的满意评价，他们依赖附近、快速、易用的补能服务。',
        more: '更多评价',
        verified: '五星认证评价',
        roles: ['城市通勤用户', '长途驾驶者', '家庭 EV 车主'],
        quotes: [
          '我选择 VoltPeak，是因为它更快找到可用站点，夜间使用也更安心。',
          '长距离出行时，提前知道站点在线，对我来说非常重要。',
          '第一次开电动车有点紧张，但 VoltPeak 让整个流程变得很清楚。'
        ]
      },
      faq: {
        label: '常见问题？',
        title: '你需要了解的一切',
        body: '这里是首次使用 VoltPeak 用户需要的 EV 充电指南。',
        items: [
          ['给 EV 充电需要多久？', '多数兼容车型使用高速直流桩，20 到 40 分钟即可补充日常通勤续航。'],
          ['VoltPeak 充电桩适配我的车吗？', '站点支持主流接口标准，App 会在出发前筛选兼容充电桩。'],
          ['价格套餐如何计算？', '偶尔使用可选即用即付，频繁使用可选会员，团队用户可选车队方案。'],
          ['如何开始一次充电？', '找到站点、停车、扫码或用 App 操作，连接充电枪并确认即可。'],
          ['充电桩不可用怎么办？', '可在 App 内上报或联系支持，站点状态也会同步给后续用户。']
        ]
      },
      newsletter: {
        label: 'VoltPeak 资讯',
        title: '订阅 VoltPeak 最新消息',
        email: '输入你的邮箱',
        submit: '立即订阅'
      }
    }
  }
}

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: savedLocale === 'zh' || savedLocale === 'en' ? savedLocale : 'en',
  fallbackLocale: 'en',
  messages
})

export default i18n
