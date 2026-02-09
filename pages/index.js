import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import Script from 'next/script'
import Link from 'next/link'

export async function getStaticProps() {
  // const allPosts = await getAllPostsForHome(preview)
  const teamData = [
    {
      headImg: '/shl.png',
      name: '沈洪利',
      tag: '创始人、资深保荐代表人',
      desc: '中信建投证券投资银行部15年从业经验，资深保荐代表人，成功运作的资产证券化市值超过千亿，为资产所有者赚取了丰厚的投资收益，为我国的产业结构调整、升级，为中国制造2025做出了积极贡献。投行从业期间阶段性承担公司投资银行质量控制工作，经手把关、指导的各类投行项目近百个。从创立玖兆投资以来，投资了一系列知名项目，为投资人创造了丰厚的回报。'
    },
    {
      headImg: '/yy.png',
      name: '远扬',
      tag: '执行总裁、创始合伙人',
      desc: '毕业于对外经济贸易大学，曾任太平洋资产管理有限公司区域高管，大连彭博投资管理有限公司董事总经理、万盈投资有限公司高管职务。拥有丰富的产业资源和人脉，与国内外诸多大型金融机构、地产公司、上市公司及政府、央企等建立了深厚的合作关系。'
    },
    // {
    //   headImg: '/tgq.png',
    //   name: '唐国庆',
    //   tag: '合伙人',
    //   desc: '江苏大学医学院医学检验专业毕业。曾任江苏迈邦生物科技有限公司总经理、中钰资本（北京）有限公司高管，在医疗器械（体外诊断）、医疗服务领域拥有丰富的投资经验。个人经历贯穿医疗领域全产业链，具有较深的行业和产业背景，深谙医疗行业发展逻辑和趋势，擅长医疗器械、医疗服务领域项目挖掘和价值判断，行业资源丰富。'
    // },
    // {
    //   headImg: '/WX20230418-144425.png',
    //   name: '吴军前',
    //   tag: '合伙人',
    //   desc: '中国社科院研究生院经济学硕士，中国审计学会会员，河南省租赁行业协会副会长，河南财经政法大学兼职教授。曾在国家审计署工作10余年，并在河南国控集团、建业集团担任高管多年，负责金融相关业务，并出版了个人专著。'
    // },
    // {
    //   headImg: '/xwh.png',
    //   name: '肖文虎',
    //   tag: '合伙人',
    //   desc: '曾任职于招商证券和光大证券，十余年服务过近百家上市公司及大股东，在上市公司债权和股权投资及创新方案设计、资产重组、市值管理等方面拥有丰富的实操经验，完成业务规模超两百亿，对中国资本市场政策及动态具有敏锐的把握。'
    // },
    // {
    //   headImg: '/wzw.png',
    //   name: '汪志伟',
    //   tag: '合伙人',
    //   desc: '曾任中国平安资深业务主管，国际龙奖获得者，多次荣获分区销冠。在多个领域拥有十余年的创业成功经历，并获得过中国品牌高峰论坛品牌跨界创新奖，拥有丰富的产业投资经验和丰富的产业资源人脉。'
    // },
    {
      headImg: '/WX20250908-135545.png',
      name: '汪伟',
      tag: '合伙人',
      desc: '吉林财经大学硕士毕业，曾任职于北京市石景山区政府，熟悉体制内财务及审计工作；2018年加入首钢基金，担任区域基金负责人，负责基金的整体运行工作；完成了多支政府产业基金的设立。'
    },
    {
      headImg: '/WechatIMG145.jpeg',
      name: '段昌胜',
      tag: '合伙人',
      desc: '曾任职于招商证券、保利地产，连续创业者，联合创立的互联网平台成功接收美股上市公司过亿元投资；参与股权、债券投融资近30亿元，参与过多家上市公司并购业务。'
    },
    {
      headImg: '/huwenjiang.png',
      name: '胡文江',
      tag: '合伙人',
      desc: '北京大学博士，吉林财经大学经济学和法学双学士。拥有超过14年私募股权和投资银行经验。曾任远洋工程投资集团副总裁、浙江博拉投资银行总裁。专长于产业投融资、并购重组、企业IPO和基金运营。'
    },
    {
      headImg: '/WX20230418-144202.png',
      name: '权伟',
      tag: '业务合伙人、律师',
      desc: '拥有多年投资银行经验，曾在多家知名律所及证券公司工作，进入投资行业后负责并完成投资的各阶段项目近20个。 2018至今，历任玖兆投资高级总监、董事总经理。'
    },
    // {
    //   headImg: '/WX20230418-144450.png',
    //   name: '向丹阳',
    //   tag: '董事总经理、注册会计师',
    //   desc: '具有拥有多年投资银行经验。曾任国都证券投资银行项目经理，参与企业IPO、非公开发行等投资银行业务。2020至今，历任玖兆投资高级总监、董事总经理。'
    // },
    {
      headImg: '/WX20240321-130039.png',
      name: '邹万鹏',
      tag: '业务合伙人、保荐代表人',
      desc: '曾任天风证券做市业务部投资总监，负责了多个项目的投资并实现上市，后任天风证券成长企业投行部副总经理，保荐代表人，负责或参与了多个项目的上市工作。'
    },
    {
      headImg: '/WX20240321-130153.png',
      name: '王博韬',
      tag: '董事总经理、会计师',
      desc: '曾供职于立信会计师事务所及毕马威华振会计师事务所，6年会计师事务所从业经历，曾参与海油发展、中金辐照、柠檬微趣等IPO项目审计，中国联通、航天机电等上市公司年报审计，具有丰富审计经验。'
    },
  ]
  const productData = [
    {
      headImg: '/product-tzh.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '天智航',
      desc: '国内第一台拥有完全自主知识产权的骨科机器人产品，第三代产品于2016年获得医疗注册许可证，是国内唯一、全球第五家获得医疗机器人注册许可证的公司，技术全球领先；受到党和国家领导人的多次考察指导。现已由中信建投证券保荐并成功登陆科创板，股票代码688277.SH。'
    },
    {
      headImg: '/product-hqxny.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '惠强新能源',
      desc: '新能源汽车动力电池隔膜生产商的头部企业，是比亚迪和宁德时代两家超一线动力电池厂的隔膜供应商。稳居干法隔膜的行业龙头地位。获得一汽集团、河南豫资等战略入股。2021年度公司实现销售量3.5亿平米，销售额2.2亿元以上，实现净利润超过5000万元。目前已申报科创板IPO。'
    },
    {
      headImg: '/WechatIMG36-removebg-preview.png',
      color: 'rgba(171, 181, 186, 1)',
      name: '精工电子',
      desc: '公司深专注于锂离子电池高端定制化应用领域，在锂离子电池正极材料、锂离子电芯、PACK智能制造等上下游关键环节拥有众多自有知识产权，已授权专利632项。公司建有山东省储能电池技术创新中心、省工程实验室、省企业技术中心等多个省级研发平台。计划2023年申报创业板IPO。'
    },
    {
      headImg: '/product-njts.png',
      color: 'rgba(214, 0, 15, 1)',
      name: '南京天溯',
      desc: '公司为卫健委及其44家直属医院搭建节能监管数据中心；专注三级以上医院市场，拿下协和、盛京、华西等七家国内前十强医院及近40家百强医院，医院客户数近400家；天溯已与华为、国家电网综合能源服务集团签订战略合作。'
    },
    {
      headImg: '/product-yhsd.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '银河水滴',
      desc: '银河水滴是步态分析全球引领者，是中国领先的专注于计算机视觉与视频大数据分析的人工智能企业，拥有先进的步态识别技术和视觉检测技术。公司业务包括研发、生产和销售步态识别及其他计算机视觉分析软硬件系统。是成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-ljjqr.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '乐聚机器人',
      desc: '拥有领先的步态算法技术，人形机器人领域技术水平在波士顿动力、日本本田之后全球排名第三。曾获得腾讯、深创投持续投资，拥有强大的股东背景。获得李克强总理两次考察，多次登上央视舞台表演，作为国内行业唯一代表亮相平昌冬奥会北京8分钟，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-xinsd.png',
      color: 'rgba(65, 65, 65, 0.8)',
      name: '芯视达',
      desc: '公司CIS芯片可用于手机、平板、电脑、安防等多种应用场景。公司核心团队主要来自OV，团队深耕芯片行业超过20年，为少数具备Pixel设计能力的公司，产品已经实现进口替代。与CIS芯片代工厂海力士和华力微深度绑定，同时闻泰作为公司大股东给予强有力的产业支持。计划2024年申报科创板IPO。'
    },
    {
      headImg: '/product-shengdian.png',
      color: 'rgba(146, 203, 227, 0.6)',
      name: '圣点科技',
      desc: '国内唯一一家独立实现静脉算法FPGA芯片设计的公司，静脉识别算法行业领先，拥有国内最大的静脉识别生物库。它拥有自主知识产权的静脉算法；为金融、军工、安防、电力、社保、教育、政府等各行业提供最优的静脉生物识别产品与解决方案。计划2024年申报科创板IPO。'
    },
    {
      headImg: '/product-jiutian.png',
      color: 'rgba(146, 203, 227, 0.2)',
      name: '九天微星',
      desc: '九天微星，民营商业航天先行者、创新者、领军者，国内首家商业航天企业。公司深度参与国家“卫星互联网”新基建，是国内领先的小卫星全产业链服务商。我国首颗民营自研百公斤级卫星，航天科技教育实现卫星创新应用闭环，商业进度全国领先，已实现独立盈利。计划2024年申报科创板IPO。'
    },
    {
      headImg: '/product-bsf.png',
      color: 'rgba(171, 181, 186, 1)',
      name: '百赛飞',
      desc: '百赛飞是一家针对医用生物功能涂层全产业链的技术服务商，是全国首家集涂层液和涂覆设备一体的技术公司。涂层品类涵盖超润滑、抗凝血、抗菌、抗污、载药等多种功能并适用于各种医疗器械的功能性医用涂层液、涂覆设备和工艺以及产品质量检测评价仪器和方法在内的成套解决方案。'
    },
    {
      headImg: '/WechatIMG9640.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '百迈生物医药',
      desc: '公司研发基地位于苏州市生物医药产业园。公司主要针对肿瘤免疫治疗这一热点方向，开发创新药物制剂，提出了一种简便可控有效的策略在体产生肿瘤疫苗，有望显著增效PD1等免疫疗法，适用于各种实体瘤，普适性强，具有广阔的市场前景。已有管线进入临床一期，计划2024年将进入临床二期。'
    },
    {
      headImg: '/product-whsw.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '伟禾生物',
      desc: '公司具备国际领先的核心技术优势，将是国内唯一一家可提供全套移植诊断产品的公司，目前已获Ⅲ类医疗器械2个，Ⅱ类产品注册证1个，Ⅰ类产品备案1个，欧盟CE注册证1个，获授权发明专利4项、软件著作权4项、实用新型4项。是国内唯一具备相关产品进口替代能力的公司。'
    },
    {
      headImg: '/product-bwy.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '百望云',
      desc: '国家税务总局增值税发票管理基础设施服务商，科技部4年“独角兽”。它作为面向产业互联网的SaaS服务商，为客户提供数字资产信息安全、交易管理等全流程服务。2021年百望联合中标电子发票服务平台（金税四期），助力税务总局建设金税四期。目前已全面开启上市工作，于2023年申报港股。'
    },
    {
      headImg: '/WechatIMG38.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '奇芯光电',
      desc: '奇芯光电作为国内光子集成领域的开拓者，是一家具有系统性、战略性研发能力的国家级高新技术企业。全球唯一量产的硅光芯片提供商，高端光芯片研发实力最强企业，世界首创改性硅基新材料使光电集成规模提高数十倍，新材料体系及主要产品性能领先世界5年。'
    },
    {
      headImg: '/product-kezhi.png',
      color: 'rgba(10, 37, 106, 0.4)',
      name: '可之科技',
      desc: '可之科技掌握业内领先的深度强化学习、可解释机器学习技术，对数据依赖性低，可快速应用于多个行业及场景。团队由全球顶尖人工智能科学家及资深行业高管领军。成功服务高考、中考、大学英语四六级考试等国家级重大考试，占领教育信息化领域制高点。'
    },
    {
      headImg: '/WechatIMG39-removebg-preview.png',
      color: 'rgba(146, 203, 227, 0.4)',
      name: '众芯汉创',
      desc: '公司以智能巡检业务为核心，打造巡检管控系统、三维数字孪生系统、缺陷识别定位分析系统等产品，为用户提供无人机、移动巡检车、固定式机巢等设备研发和定制，以及智能巡检服务及专业培训等服务支持。公司开发的无人机管控平台系统市场占有率第一。计划2024年申报创业板IPO。'
    },
    {
      headImg: '/WechatIMG40-removebg-preview.png',
      color: 'rgba(146, 203, 227, 0.4)',
      name: '优锘科技',
      desc: '数字孪生行业的的领先者，目前已取得35+项专利授权，多款软件产品取得北京市新技术新产品认定。公司已形成“工具平台+行业应用+产业生态”的完整数字孪生业务矩阵，为政府、企业等提供在数字世界中认知和管控现实世界真实数字化系统的能力和服务。预计2023年四季度申报科创板IPO。'
    },
    {
      headImg: '/WechatIMG41.png',
      color: 'rgba(10, 37, 106, 0.1)',
      name: '南方测绘',
      desc: '中国地理信息企业百强榜首，中国排名第一，世界排名第四；国内唯一拥有基于高精度时空信息硬件、软件和系统解方案的全栈技术能力。3个省部级研究中心和1个院士工作站，专利236项；承担国家北斗二代重大专项、3次承担或参与863计划和国家科技支撑计划，获国家科技技术进步奖。'
    },
    {
      headImg: '/WechatIMG42.png',
      color: '#4798CB',
      name: '敬科机器人',
      desc: '公司是专注从事协作机器人技术及产品开发的高科技企业，在2018年国际数据公司（IDC）发布的协作机器人年度创新者评选报告中，被评为全球四个“协作机器人创新者”之一。也是第一家在德国汉诺威工博会（2016年）展出7轴协作机器人的中国协作机器人企业。计划2025年申报科创板IPO。'
    },
    {
      headImg: '/WechatIMG43-removebg-preview.png',
      color: '#FCF3DD',
      name: '科韵激光',
      desc: '公司致力于面板激光修复和切割设备，修复技术引进韩国COWINDST，切割设备类型齐全、修复设备技术领先。作为国内唯一一家能够量产Array INK Repair设备的企业，具有极高的竞争优势与先发优势；得益于修复设备的深厚技术积淀，科韵全面布局新型显示、PCB、半导体和光伏领域多条线产品。'
    },
    {
      headImg: '/WechatIMG44-removebg-preview.png',
      color: '#C1E0C9',
      name: '谷器数据',
      desc: '公司是行业内唯一一家满足汽车行业的全球质量管理体系标准IATF16949，国内第一、唯一通过SaaS+低代码开发的企业数字化转型解决方案为企业赋能。目前已为奔驰、北汽等知名一级供应商，中联重科、山东临工等工程机械客户，安达维尔航空座椅等航空航天客户，明阳智能等复杂装备客户提供服务。'
    },
    {
      headImg: '/WechatIMG45-removebg-preview.png',
      color: '#B6D2DE',
      name: '道枢数字',
      desc: '公司紧密贴合互联网时代发展趋势，依托二十余载行业经验，主要面向智慧警务、智慧应急、智慧治理等领域，基于对需求侧的深刻理解，依托“端+云”架构的咨询方法论和行业认知解决方案，重构行业需供关系，为客户提供规划设计、系统集成、应用创新和城市运营等全方位的服务和支持。'
    }
  ]

  function dateFormat(fmt, date) {
      let ret;
      const opt = {
          "Y+": date.getFullYear().toString(),        // 年
          "m+": (date.getMonth() + 1).toString(),     // 月
          "d+": date.getDate().toString(),            // 日
          "H+": date.getHours().toString(),           // 时
          "M+": date.getMinutes().toString(),         // 分
          "S+": date.getSeconds().toString()          // 秒
          // 有其他格式化字符需求可以继续添加，必须转化成字符串
      };
      for (let k in opt) {
          ret = new RegExp("(" + k + ")").exec(fmt);
          if (ret) {
              fmt = fmt.replace(ret[1], (ret[1].length == 1) ? (opt[k]) : (opt[k].padStart(ret[1].length, "0")))
          };
      };
      return fmt;
  }
  const res = await fetch(`http://127.0.0.1:7001/api/getArticleListIndex`)
  const data = await res.json()
  let articleListType1 = [];
  let articleListType2 = [];
  data.data.articleList.map(t=>{
    t.IMG = 'https://ess-website-img.oss-accelerate.aliyuncs.com' + t.IMG.replace('/img/ueditor', '') + '?x-oss-process=image/resize,w_300'
    t.CREATE_TIME = dateFormat("YYYY.mm.dd", new Date(t.CREATE_TIME))
    if (t.TYPE_NAME == '玖兆精选' && articleListType1.length < 2) {
      articleListType1.push(t)
    }
    if (t.TYPE_NAME == '项目动态' && articleListType2.length < 2) {
      articleListType2.push(t)
    }
  })
  return {
    props: { teamData, productData, articleListType1, articleListType2},
  }
}

export default function Home({ teamData, productData, articleListType1, articleListType2}) {
  let state = {
    pre: 'nav-1'
  }
  let removeColor = () => {
    let list = ['nav-1','nav-2','nav-3','nav-4','nav-5']
    list.forEach((e,index)=>{
      document.getElementById(e).setAttribute("class", styles.navItem);  
    })
  }
  let addColor = () => { 
    if(state.pre != 'nav-0') {
      document.getElementById(state.pre).setAttribute("class", `${styles.navItem} ${styles.navItemActive}`);
    }
  }
  let handleColor = (evt) => {
    removeColor(); //去掉颜色
    let evtId = evt.target.getAttribute('id');
    state.pre = evtId;
    addColor();
  }
  let InitNav = (clickName)=> {
    let list = ['nav-0-content','nav-1-content','nav-2-content','nav-3-content','nav-4-content','nav-5-content']
    list.forEach((e,index)=>{
      let scrollTop = document.documentElement.scrollTop || window.pageYOffset || document.body.scrollTop;
      if (!document.getElementById(e)) {
        return
      }
      const offsetTopStart = document.getElementById(e).offsetTop;
      const offsetHeight = document.getElementById(e).offsetHeight;
      const offsetTopEnd = offsetTopStart + offsetHeight;

      if (offsetTopStart <= (scrollTop+100) && (scrollTop+100) <= offsetTopEnd) {
        removeColor();
        state.pre = e.replace('-content', '');
        if(state.pre != 'nav-0') {
          document.getElementById(state.pre).setAttribute("class", `${styles.navItem} ${styles.navItemActive}`);
        }
      }
    })
  }
  let getUrlParams = (name)=>{
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");    //构造一个含有目标参数（name）的正则表达式。
    var r = window.location.search.substr(1).match(reg);   // 用这则表达式筛选出含有目标参数(name)的 r。
    if (r != null) return unescape(r[2]); return null;              //返回参数值。
  }
  function openUrl (url){
    window.open(url)
  }
  return (
    <div className={styles.container}>
      <Head>
        <title>玖兆投资-经玖至兆 为您投资</title>
        <meta name="description" content="玖兆投资主要围绕硬科技、大健康领域开展投资，投资风格是“精品+赋能+重仓”，核心优势是“专业精深+价值投资+全面赋能”。前期筛选优质的投资项目，后续为被投资企业提供专业、全面、管家式的投行服务，进行深度赋能。" /> 
        <meta name="keywords" content="玖兆投资,玖兆投资官网,沈洪利,投资机构,VC,PE,天使投资,红杉,深创投,中信建投,君联资本,IDG,经纬,天智航,南京天溯,百望云,惠强新能源,银河水滴,乐聚机器人,京冶轴承,元年科技,百赛飞,伟禾生物,百迈生物医药,大帐房" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/animate.min.css" />
      </Head>

      <main className={styles.main}>
        {/* 头部 */}
        <div className={styles.nav}>
          <div className={styles.navContainer}>
            <div id="nav-0" className={styles.navLogo}>
              <img src="https://ess-website-img.oss-accelerate.aliyuncs.com/logo.png" />
            </div>
            <div id="navMenus" className={styles.navMenus}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div id="navList" className={styles.navItemList}>
              <div id="nav-1" className={styles.navItem} >
                关于我们
              </div>
              <div id="nav-2" className={styles.navItem} >
                管理团队
              </div>
              <div id="nav-3" className={styles.navItem} >
                投资项目
              </div>
              <div id="nav-4" className={styles.navItem} >
                玖兆动态
              </div>
              <div id="nav-5" className={styles.navItem} >
                联系我们
              </div>
            </div>
          </div>
        </div>
        <div className={styles.viewConent}>
          <div id="nav-0-content" className={styles.banner}>
              <div className={styles.bannerContent}>
                <p className={styles.companyName + ' wow fadeInDown'}  data-wow-duration="1s" data-wow-delay="0s">玖兆投资</p>
                <p className={styles.companyDesc1 + ' wow fadeInDown'} data-wow-duration="1.5s" data-wow-delay="0s">经玖至兆 为您投资</p>
                <p className={styles.companyDesc2 + ' wow fadeInDown'} data-wow-duration="1.5s" data-wow-delay="0s">玖兆康乾投资管理有限公司成立于2016年5月，在北京、上海、合肥、深圳、南京、成都、大连、西安等地设有分支机构。</p>
                {/* <p className={styles.companyDesc2 + ' wow fadeInDown'} data-wow-duration="1.5s" data-wow-delay="0s">目前旗下管理多支基金，管理资金规模超过100亿元人民币。</p> */}
              </div>
          </div>
          <div id="nav-1-content" className={styles.touzicelue}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px'}} className={styles.touzicelueTitleBg + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">关于我们</div>
            </div>
            <div className={styles.touzicelueImageList + ' wow flipInX'} data-wow-duration="1.5s" data-wow-delay="0s">
              <Image
                  src="/touzicelue.png"
                  alt="Picture of the touzicelue"
                  width={130}
                  height={130}
                />
              <Image
                src="/touzicelue2.png"
                alt="Picture of the touzicelue"
                width={130}
                height={130}
              />
              <Image
                src="/touzicelue3.png"
                alt="Picture of the touzicelue"
                width={130}
                height={130}
              />
            </div>
            <div className={styles.touzicelueContent + ' wow zoomInRight'} data-wow-duration="2s" data-wow-delay="0s">
              <p>在投资策略上，公司主要围绕硬科技、大健康领域开展投资，投资风格是“精品+赋能+重仓”，核心优势是“专业精深+价值投资+全面赋能”。前期筛选优质的投资项目，后续为被投资企业提供专业、全面、管家式的投行服务，进行深度赋能。  </p>
              <p style={{marginTop: '40px'}}>公司主要围绕《中国制造2025》、《国民经济和社会发展第十四个五年规划和2035年远景目标纲要》确定的方向以及我国在关键领域存在的短板和不足，重点投资于高端装备制造、人工智能与大数据、生物医药大健康、新能源新材料、新一代信息技术、军民融合等领域能够实现进口替代、自主可控、国际引领的项目。</p>
            </div>
            <div className={styles.touzicelueStarList  + ' wow rollIn'} data-wow-duration="2s" data-wow-delay="0s">
              {
                [0,1,2,3,4].map((number) =><Image
                  key={number}
                  src="/StarIcon.png"
                  alt="Picture of the touzicelue"
                  width={22}
                  height={22}
                />)
              }
            </div>
          </div>
          <div id="nav-2-content" className={styles.teamIntro}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px', color: '#FFF', opacity: '1'}} className={styles.touzicelueTitleBg + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">管理团队</div>
            </div>
            <div className={styles.teamList}>
              {
                teamData.map((t) =><div key={t.name} className={styles.teamItem}>
                  <div style={{width: '119px', height: '119px', overflow: 'hidden', borderRadius: '50%'}} data-wow-duration="1.5s" data-wow-delay="0s">
                    <img
                      className={styles.teamHeadImg + ' wow flipInX'} 
                      src={'https://ess-website-img.oss-accelerate.aliyuncs.com' + t.headImg}
                      alt="Picture of the touzicelue"
                      width='119'
                      height='auto'
                    />
                  </div>
                  <p className={styles.teamName+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.name}</p>
                  <p className={styles.teamTag+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.tag}</p>
                  <p className={styles.teamDesc+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.desc}</p>
                </div>)
              }
            </div>
          </div>
          {/* <div id="nav-3-content" className={styles.touzixiangmu}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px'}} className={styles.touzicelueTitleBg + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">投资项目</div>
            </div>
            <div className={styles.productList}>
              {
                productData.map((t) =><div key={t.name}  className={styles.productItem+ ' wow rotateInUpLeft'} data-wow-duration="1.5s" data-wow-delay="0s">
                  <div className={styles.productImg} style={{background: t.color}}><img src={'https://ess-website-img.oss-accelerate.aliyuncs.com' + t.headImg} /></div>
                  <div className={styles.productContent}>
                    <p className={styles.productName}>{t.name}</p>
                    <p className={styles.productDesc + ' TextWidthScope8'}>{t.desc}</p>
                  </div>
                </div>)
              }
            </div>
          </div> */}
          <div id="nav-4-content" className={styles.news}>
            <div  className={styles.newsContent + ' ' +styles.newsContent1200}>
              <div className={styles.newsTypeTitle+ ' wow bounceInUp'} data-wow-duration="1.5s" data-wow-delay="0s">
                <div style={{display: 'flex', flexDirection: 'row', justifyContent:'space-between', alignItems: 'center'}}><span>项目动态</span>
                  <span onClick={()=>openUrl('/articles_product')} style={{fontSize: '14px', color: '#222328', cursor: 'pointer', marginRight: '15px', display: 'flex',flexDirection:'row', justifyContent: 'flex-end',alignItems:'center'}}>
                        更多<img src="https://jdxl-img.jdxlt.com/uploads/665cd22e59eb4bc4b24fac476a043c84.png" style={{transform: 'rotate(180deg)', width: '16px'}} />
                      </span>
                </div>
                <div style={{display: 'flex', flexDirection: 'row', justifyContent:'space-between', alignItems: 'center'}}><span>玖兆精选</span>
                
                  <span onClick={()=>openUrl('/articles_news')} style={{fontSize: '14px', color: '#222328', cursor: 'pointer', marginRight: '15px', display: 'flex',flexDirection:'row', justifyContent: 'flex-end',alignItems:'center'}}>
                        更多<img src="https://jdxl-img.jdxlt.com/uploads/665cd22e59eb4bc4b24fac476a043c84.png" style={{transform: 'rotate(180deg)', width: '16px'}} />
                      </span>
                </div>
              </div>
              <div className={styles.mixnewsContent + ' wow bounceInUp'} data-wow-duration="1.5s" data-wow-delay="0s">
                <div className={styles.dongtaiContent}>
                  {
                    articleListType2.map((t) =><div key={t.id} onClick={()=>openUrl(t.LINK)} className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div>)
                  }
                </div>
                <div className={styles.jingxuanContent}>
                  {
                    articleListType1.map((t) =><div key={t.id} onClick={()=>openUrl(t.LINK)} className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div>)
                  }
                  
                </div>
              </div>
            </div>
            <div  className={styles.newsContent + ' ' +styles.newsContent900}>
              <div className={styles.mixnewsContent}>
                
                <div className={styles.dongtaiContent}>
                  <div style={{display: 'flex', flexDirection: 'row', justifyContent:'space-between', alignItems: 'center',  marginBottom: '5px'}}><span>项目动态</span>
                      <span onClick={()=>openUrl('/articles_product')} style={{fontSize: '14px', color: '#222328', cursor: 'pointer', marginRight: '15px', display: 'flex',flexDirection:'row', justifyContent: 'flex-end',alignItems:'center'}}>
                        更多<img src="https://jdxl-img.jdxlt.com/uploads/665cd22e59eb4bc4b24fac476a043c84.png" style={{transform: 'rotate(180deg)', width: '16px'}} />
                      </span>
                  </div>
                  {
                    articleListType2.map((t) =>
                    <div key={t.id} onClick={()=>openUrl(t.LINK)} className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div>)
                  }
                </div>
                <div className={styles.jingxuanContent}>
                  <div style={{display: 'flex', flexDirection: 'row', justifyContent:'space-between', alignItems: 'center', marginBottom: '5px'}}><span>玖兆精选</span>
                    <span onClick={()=>openUrl('/articles_news')} style={{fontSize: '14px', color: '#222328', cursor: 'pointer', marginRight: '15px', display: 'flex',flexDirection:'row', justifyContent: 'flex-end',alignItems:'center'}}>
                        更多<img src="https://jdxl-img.jdxlt.com/uploads/665cd22e59eb4bc4b24fac476a043c84.png" style={{transform: 'rotate(180deg)', width: '16px'}} />
                      </span>
                  </div>
                  {
                    articleListType1.map((t) =>
                    <div key={t.id} onClick={()=>openUrl(t.LINK)} className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div>)
                  }
                </div>
              </div>
            </div>
          </div>
          <div id="nav-5-content" className={styles.lianxiwomen}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px', color: '#FFF', opacity: '1'}} className={styles.touzicelueTitleBg + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">联系我们</div>
            </div>
            <p className={styles.lianxiwomenTel + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">联系电话：010-53398289 <span>邮箱：jiuzhaotouzi@jzcap.com</span></p>
            <div className={styles.lianxiwomendiv + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s"></div>
              <div className={styles.lianxiwomenContent + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">
                <div className={styles.lianxiwomenOther} style={{margin: '0 58px'}}>
                  <div style={{fontSize: '18px', marginBottom: '40px'}}>办公地址</div>
                  <div style={{fontSize: '15px', lineHeight: '15px'}}>
                     <p>北京：北京市朝阳区西大望路甲22号合生汇写字楼S606</p>
                     <p>上海：上海市虹口区东大名路501号白玉兰广场办公楼</p>
                     <p>合肥：安徽省合肥市瑶海区幸福路与桃花潭路交口中国网谷物联网科技产业园1号楼20层</p>
                     <p>深圳：深圳市南山区粤海街道科技园社区科发路3号中电长城大厦B-1608</p>
                     <p>南京：江苏省南京市雨花台区软件大道170-1号天溯科技园3号楼</p>
                     <p>成都：四川省成都市成华区万科路9号万科魅力之城金库三单元1415</p>
                     <p>大连：辽宁省大连市中山区人民路50号时代广场A座3103</p>
                     <p>西安：陕西省西安市雁塔区高新区锦业一路6号永利国际金融中心4层409</p>
                  </div>
                </div>
                <div className={styles.lianxiwomenOther + ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s" style={{margin: '0 58px'}}>
                  <div style={{fontSize: '18px', marginBottom: '40px'}}>官方公众号</div>
                  <div className="wechat">
                    <img src='https://ess-website-img.oss-accelerate.aliyuncs.com/wechat.png' />
                  </div>
                </div>
              </div>
          </div>
          <div className='footerCopyRight'>
            Copyright©2021 玖兆投资 <a href="https://beian.mps.gov.cn/#/query/webSearch" style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color:'rgb(116, 154, 227) !important'
            }}><img src="https://beian.mps.gov.cn/img/logo01.dd7ff50e.png" style={{
              width: '16px',
                margin: '5px'
            }}></img>辽公网安备21020202000684号</a> <a href="https://beian.miit.gov.cn/#/Integrated/recordQuery">辽ICP备2021008324号-1</a>
            </div>
          <Script
            id="stripe-js"
            src="/jquery.min.js"
            onLoad={() => {
              if(getUrlParams('click')) {
                const offsetTop = document.getElementById(getUrlParams('click') + '-content').offsetTop;
                let navHeight = 100;
                if (window.screen.width < 768) {
                  navHeight = 54;
                }
                let target = offsetTop - navHeight;
                $("html,body").animate({scrollTop: target}, 400, function() {
                    $(window).on('scroll', InitNav);
                    if (window.screen.width < 768) {
                      document.getElementById('navList').style.display = 'none';
                    }
                });
                window.history.replaceState({},document.title,location.pathname);
              }
              InitNav() // 初始化应该亮哪个
              let list = ['nav-0','nav-1','nav-2','nav-3','nav-4','nav-5']
              $(window).on('scroll', InitNav);
              list.forEach((e,index)=>{
                // 绑定点击事件
                document.getElementById(e).onclick=(event)=>{
                  $(window).off('scroll', InitNav);// 取消滚动监听
                  if (e != 'nav-0') {
                    handleColor(event)
                  }
                  const offsetTop = document.getElementById(e + '-content').offsetTop;
                  let navHeight = 100;
                  if (window.screen.width < 768) {
                    navHeight = 54;
                  }
                  let target = offsetTop - navHeight;
                  $("html,body").animate({scrollTop: target}, 400, function() {
                      $(window).on('scroll', InitNav);
                      if (window.screen.width < 768) {
                        document.getElementById('navList').style.display = 'none';
                      }
                  });
                  
                };  
              })
              document.getElementById('navMenus').onclick=(event)=>{
                if (document.getElementById('navList').style.display == 'none') {
                  document.getElementById('navList').style.display = 'flex';
                } else {
                  document.getElementById('navList').style.display = 'none';
                }
                
              }
              
            }}
          />
          <Script
            id="wow-js"
            src="/wow.min.js"
            onLoad={() => {
              if(window.screen.width>768) {
                var wow = new WOW({
                    boxClass: 'wow',
                    animateClass: 'animated',
                    offset: 0,
                    mobile: true,
                    live: true
                });
                wow.init();
              }
            }} 
          />
        </div>
      </main>
    </div>
  )
}
