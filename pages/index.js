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
      tag: '创始人',
      desc: '中信建投证券投资银行部15年从业经验，资深保荐代表人，成功运作的资产证券化市值超过千亿，为资产所有者赚取了丰厚的投资收益，为我国的产业结构调整、升级，为中国制造2025做出了积极贡献。投行从业期间阶段性承担公司投资银行质量控制工作，经手把关、指导的各类投行项目近百个。从创立玖兆投资以来，投资了一系列知名项目，为投资人创造了丰厚的回报。'
    },
    {
      headImg: '/yy.png',
      name: '远扬',
      tag: '执行总裁、创始合伙人',
      desc: '毕业于对外经济贸易大学，曾任太平洋资产管理有限公司区域高管，大连彭博投资管理有限公司董事总经理、万盈投资有限公司高管职务。拥有丰富的产业资源和人脉，与国内外诸多大型金融机构、地产公司、上市公司及政府、央企等建立了深厚的合作关系。'
    },
    {
      headImg: '/tgq.png',
      name: '唐国庆',
      tag: '合伙人',
      desc: '江苏大学医学院医学检验专业毕业。曾任江苏迈邦生物科技有限公司总经理、中钰资本（北京）有限公司高管，在医疗器械（体外诊断）、医疗服务领域拥有丰富的投资经验。个人经历贯穿医疗领域全产业链，具有较深的行业和产业背景，深谙医疗行业发展逻辑和趋势，擅长医疗器械、医疗服务领域项目挖掘和价值判断，行业资源丰富。'
    },
    {
      headImg: '/wzw.png',
      name: '汪志伟',
      tag: '合伙人',
      desc: '曾任中国平安资深业务主管，国际龙奖获得者，多次荣获分区销冠。在多个领域拥有十余年的创业成功经历，并获得过中国品牌高峰论坛品牌跨界创新奖，拥有丰富的产业投资经验和丰富的产业资源人脉。'
    },
    {
      headImg: '/lry.png',
      name: '刘端岩',
      tag: '合伙人',
      desc: '曾任职民生银行多年，参与多个上市公司融资，沉淀了丰富的机构客户资源。同时担任多项国家级创新创业大赛评委及大型企业专家顾问，拥有丰富的上市公司产业资源及投资经验，具备扎实的研究功底，擅长发掘产业细分龙头项目。'
    },
    {
      headImg: '/kongfei.png',
      name: '孔飞',
      tag: '合伙人',
      desc: '中南财经大学毕业，金融学、会计学双学位。曾先后在南方民和、大华天诚及毕马威华振会计师事务所任职，拥有9年的大型内资、外资事务所审计经验；并在国信证券及财通证券投资银行部担任董事总经理，拥有丰富的IPO及资产重组经验。'
    },
    {
      headImg: '/xwh.png',
      name: '肖文虎',
      tag: '合伙人',
      desc: '曾任职于招商证券和光大证券，十余年服务过近百家上市公司及大股东，在上市公司债权和股权投资及创新方案设计、资产重组、市值管理等方面拥有丰富的实操经验，完成业务规模超两百亿，对中国资本市场政策及动态具有敏锐的把握。'
    },
    {
      headImg: '/tangwei.png',
      name: '唐维',
      tag: '合伙人',
      desc: '澳门科技大学工商管理博士。曾任职国内知名会计师事务所、国泰君安投行、雅居乐资本，近10年投行投资经验，代表项目有欧派家居、威马汽车、安居客等；创业方面，参与创立的高品咨询服务了近百家拟上市及上市公司的资本运作咨询项目。'
    }
  ]
  const productData = [
    {
      headImg: '/product-tzh.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '天智航',
      desc: '国内第一台拥有完全自主知识产权的骨科机器人产品，为中国医疗机器人开拓者，获得100余项专利、20余项国家级和省部级科研重点项目、是医疗机器人国家地方联合工程研究中心依托单位。现已由中信建投证券保荐并成功登陆科创板，股票代码688277.SH。'
    },
    {
      headImg: '/product-njts.png',
      color: 'rgba(214, 0, 15, 1)',
      name: '南京天溯',
      desc: '医院智慧管理领域龙头企业，是一家以“平台+生态+管家”模式帮助医院及公共事业单位的运营管理实现数字化转型的平台型科技服务公司，成功打造了：国家卫健委、北京协和医院，盛京医院等标杆项目，是成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-bwy.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '百望云',
      desc: '百望股份是一家为企业、政府及公共组织提供从销项开票、进项抵扣到纳税申报的涉税业务全案服务商，公司提供“智采、智链、智票、智税、智数”五大领域SaaS产品和服务，是助力产业互联网数字化变革的中国领先的数字商业平台，是成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-hqxny.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '惠强新能源',
      desc: '新能源汽车动力电池隔膜生产商的头部企业，在国内锂电池隔膜干法生产行业位居前列，跻身世界干法单拉隔膜制造领先行列。其核心产品一次成型三层共挤(PP/PP/PP&PP/PE/PP)高端动力隔膜为中国首创、世界领先。它是比亚迪和宁德时代两家超一线动力电池厂的隔膜供应商，是成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-yhsd.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '银河水滴',
      desc: '银河水滴是步态分析全球引领者，公司行业地位为全球领先、国内唯一，当前持有及在申专利合计270余项，拥有全球最高的步态识别精度和全球最大的步态数据库作为技术支撑，并参与行业标准制定，是成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-ljjqr.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '乐聚机器人',
      desc: '拥有领先的步态算法技术，人形机器人领域技术水平在波士顿动力、日本本田之后全球排名第三。曾获得腾讯、深创投持续投资，拥有强大的股东背景。获得李克强总理两次考察，多次登上央视舞台表演，作为国内行业唯一代表亮相平昌冬奥会北京8分钟，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-jzzc.png',
      color: 'rgba(0, 97, 68, 1)',
      name: '京冶轴承',
      desc: '国内唯一能够提供5MW以上风力发电轴承的公司，是国内为数不多的整套风电轴承供应商之一，公司风电轴承产品客户主要为大型央企、国企、上市公司等风电主机厂。三峡集团、铁路总公司入股形成在海上风电轴承、高铁轴承的进口替代和独家合作，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-ynkj.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '元年科技',
      desc: '国内成立时间最早的管理会计信息化服务公司，第一大股东为高瓴资本管理的基金。公司董事长是财政部首届管理会计咨询专家、中国会计学会信息化专业委员会副主任，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-jiutian.png',
      color: 'rgba(171, 181, 186, 1)',
      name: '芯视达',
      desc: '芯视达是一家IC设计公司，专注于图像显示芯片的设计开发，致力于为全球显示驱动IC行业提供一站式整体解决方案。公司核心团队主要来自OV，团队深耕芯片行业超过20年，拥有丰富的产业经验。芯视达是少数具备Pixel设计能力的公司，其产品已经实现进口替代，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-shengdian.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '圣点科技',
      desc: '圣点科技是国内唯一一家独立实现静脉算法FPGA芯片设计的公司，是新一代生物识别-静脉识别领域的细分龙头企业。它拥有国内最大的静脉识别生物库，具有军工资质，可为金融、军工、安防、电力、社保、教育、政府等各行业提供最优的静脉生物识别产品与解决方案，为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-jiutian.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '九天微星',
      desc: '九天微星，民营商业航天先行者、创新者、领军者，国内首家商业航天企业。九天微星深度参与国家“卫星互联网”新基建，是国内领先的小卫星全产业链服务商。我国首颗民营自研百公斤级卫星，首次民营在轨交付，唯一在轨商业化运营超过三年。九天微星为成熟且具备IPO申报条件的企业。'
    },
    {
      headImg: '/product-kezhi.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '可之科技',
      desc: '可之科技掌握业内领先的深度强化学习、可解释机器学习技术，对数据依赖性低，可快速应用于多个行业及场景。团队由全球顶尖人工智能科学家及资深行业高管领军，具有扎实的底层技术研发能力、产品运营能力和行业经验。其成功服务高考、中考、大学英语四六级考试等国家级重大考试，占领教育信息化领域制高点。+城市，已与全国100+政府园区展开合作。'
    },
    {
      headImg: '/product-bsf.png',
      color: 'rgba(171, 181, 186, 1)',
      name: '百赛飞',
      desc: '百赛飞是一家针对医用生物功能涂层全产业链的技术服务商，基于创始人具有国际地位的学术造诣和核心团队二十多年生物材料表界面领域研究积累，涂层品类涵盖超润滑、抗凝血、抗菌、抗污、载药等多种功能并适用于各种医疗器械。公司产品和成套解决方案实现了对进口产品的替代和超越。'
    },
    {
      headImg: '/product-whsw.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '伟禾生物',
      desc: '公司主要开发免疫领域基因诊断产品，包括：移植免疫产品、免疫疾病检测产品、药物精准使用、输血免疫检测产品，是国内唯一一家可提供全套移植诊断产品的公司，是国内唯一具备相关产品进口替代能力的公司。'
    },
    {
      headImg: '/product-brswyl.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '百迈生物医药',
      desc: '公司主要针对肿瘤免疫治疗这一热点方向，开发创新药物制剂，提出了一种简便可控有效的策略在体产生肿瘤疫苗，有望显著增效PD1等免疫疗法，适用于各种实体瘤，普适性强，具有广阔的市场前景，计划明年底进入临床二期。'
    },
    {
      headImg: '/product-dzf.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '大账房',
      desc: '传统财税到智能财税行业转型升级的引领者。集团在多个一二线城市设有超过10个控股子公司，公司拥有100多项软件与专利技术，500多个服务机构，服务团队人数超过一万两千多人，业务覆盖全国400+城市，已与全国100+政府园区展开合作。'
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
                <p className={styles.companyDesc2 + ' wow fadeInDown'} data-wow-duration="1.5s" data-wow-delay="0s">玖兆康乾投资管理有限公司成立于2016年5月，在北京、上海、深圳、广州、南京、成都、大连、西安等地设有分支机构。</p>
                <p className={styles.companyDesc2 + ' wow fadeInDown'} data-wow-duration="1.5s" data-wow-delay="0s">目前旗下管理多支基金，管理资金规模超过100亿元人民币。</p>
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
                  <img
                    className={styles.teamHeadImg + ' wow flipInX'} data-wow-duration="1.5s" data-wow-delay="0s"
                    src={'https://ess-website-img.oss-accelerate.aliyuncs.com' + t.headImg}
                    alt="Picture of the touzicelue"
                    width='119'
                    height='119'
                  />
                  <p className={styles.teamName+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.name}</p>
                  <p className={styles.teamTag+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.tag}</p>
                  <p className={styles.teamDesc+ ' wow fadeInUp'} data-wow-duration="1.5s" data-wow-delay="0s">{t.desc}</p>
                </div>)
              }
            </div>
          </div>
          <div id="nav-3-content" className={styles.touzixiangmu}>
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
          </div>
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
                     <p>北京：北京市东城区东长安街1号东方广场中办公楼C2座11层1108-09</p>
                     <p>上海：上海市虹口区东大名路501号白玉兰广场办公楼</p>
                     <p>深圳：广东省深圳市福田保税区长富金茂大厦一号楼609室</p>
                     <p>广州：广东省广州市天河区金融城绿地中心1306</p>
                     <p>南京：江苏省南京市雨花台区软件大道170-1号天溯科技园3号楼</p>
                     <p>成都：四川省成都市成华区万科路9号万科魅力之城金库 三单元1415</p>
                     <p>大连：辽宁省大连市中山区延安路9号一方大厦9层B</p>
                     <p>西安：陕西省西安市雁塔区锦业一路58号嘉昱大厦B座9层</p>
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
          Copyright©2021 玖兆投资  <a href="https://beian.miit.gov.cn/#/Integrated/recordQuery">辽ICP备2021008324号-1</a>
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
