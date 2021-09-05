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
      tag: '玖兆投资董事长、创始人、资深保荐代表人',
      desc: '中信建投证券投资银行部15年从业经验，成功运作的资产证券化市值超过千亿，为资产所有者赚取了丰厚的投资收益，为我国的产业结构调整、升级，为中国制造2025做出了积极贡献。投行从业期间有四年时间负责公司投资银行质量控制工作，经手把关、指导的各类投行项目近百个。从创立玖兆投资以来，投资了天智航（688277.SH）、百望股份、南京天溯、惠强新材、乐聚机器人、京冶轴承、元年科技、百赛飞、苏州百迈、大账房等一系列知名项目，得到了同行及市场的广泛认可。'
    },
    {
      headImg: '/yy.png',
      name: '远扬',
      tag: '执行总裁、创始合伙人',
      desc: '毕业于对外经济贸易大学，曾任太平洋资产管理有限公司高级专务、大连彭博投资管理有限公司董事总经理、万盈投资有限公司副总经理等职务。拥有丰富的产业资源和人脉，与首创证券、光大控股、平安集团等大型金融机构及众多地产公司具有多年良好的合作基础，掌握众多投融资渠道，与众多上市公司及政府、央企保持多年良好的合作基础。并有天智航 (688277)、小米集团(01810)、奇安信(688561)等重点项目投资经历。'
    },
    {
      headImg: '/tgq.png',
      name: '唐国庆',
      tag: '合伙人',
      desc: '江苏大学医学院医学检验专业，医学学士、主管检验师。曾任江苏迈邦生物科技有限公司总经理，曾任中钰资本（北京）有限公司高管，负责医疗器械（体外诊断）、医疗服务方向的投资业务。个人经历贯穿医疗领域全产业链，具有较深的行业和产业背景，深谙医疗行业发展逻辑和趋势，擅长医疗器械、医疗服务领域项目挖掘和价值判断，行业资源丰富。'
    },
    {
      headImg: '/wzw.png',
      name: '汪志伟',
      tag: '合伙人',
      desc: '中信建投证券投资银行部15年从业经验，成功运作的资产证券化市值超过千亿，为资产所有者赚取了丰厚的投资收益，为我国的产业结构调整、升级，为中国制造2025做出了积极贡献。投行从业期间有四年时间负责公司投资银行质量控制工作，经手把关、指导的各类投行项目近百个。从创立玖兆投资以来，投资了天智航（688277.SH）、百望股份、南京天溯、惠强新材、乐聚机器人、京冶轴承、元年科技、百赛飞、苏州百迈、大账房等一系列知名项目，得到了同行及市场的广泛认可。'
    },
    {
      headImg: '/xwh.png',
      name: '肖文虎',
      tag: '合伙人',
      desc: '曾任职于招商证券和光大证券，十余年服务过数十家上市公司及大股东，具有丰富的债权和股权投资经验，完成业务规模近百亿，服务过索芙特、国海证券、卓胜微、梦洁股份、文化长城、霸王集团等等上市公司及股东，股权投资案例包括：德奥通航、京冶轴承、南京天溯、银河水滴等等，对注册制时代的资本市场有独到深刻的理解。'
    },
    {
      headImg: '/lry.png',
      name: '刘端岩',
      tag: '合伙人',
      desc: '曾任职民生银行多年，参与多个上市公司融资。曾任煜盛文化（HK01859）董助兼证代，负责上市筹备、行业研究、投资协议签署等工作。曾担任多项国家总决赛评委及大型企业专家顾问，拥有丰富的上市公司产业资源及投资经验，具备扎实的研究功底，擅长发掘产业细分龙头项目，投资案例：鹍远基因、天智航（SH688277）、南京天溯等细分龙头项目。'
    }
  ]
  const productData = [
    {
      headImg: '/product-tzh.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '天智航',
      desc: '国内第一台拥有完全自主知识产权的骨科机器人产品，现已由中信建投证券保荐并成功登陆科创板，股票代码688277.SH。'
    },
    {
      headImg: '/product-jzzc.png',
      color: 'rgba(0, 97, 68, 1)',
      name: '京冶轴承',
      desc: '国内唯一能够提供3MW以上风力发电轴承的公司，三峡集团、铁路总公司入股形成在海上风电轴承、高铁轴承的进口替代和独家合作，计划2012年申报科创板。'
    },
    {
      headImg: '/product-hqxny.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '惠强新能源',
      desc: '新能源汽车动力电池隔膜生产商的头部企业，是比亚迪和宁德时代两家超一线动力电池厂的隔膜供应商。目前已全面开启上市工作，拟于2021年申报IPO。'
    },
    {
      headImg: '/product-njts.png',
      color: 'rgba(214, 0, 15, 1)',
      name: '南京天溯',
      desc: '医院智慧管理领域龙头企业，是一家以“平台+生态+管家”模式帮助医院的运营管理实现数字化转型的平台型科技服务公司。投资仅两个月时间，估值已翻3倍。'
    },
    {
      headImg: '/product-ljjqr.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '乐聚机器人',
      desc: '拥有领先的步态算法技术，人形机器人领域技术水平在波士顿动力、日本本田之后全球排名第三。曾获得腾讯、深创投持续投资，拥有强大的股东背景。获得李克强总理两次考察，多次登上央视舞台表演，作为国内行业唯一代表亮相平昌冬奥会北京8分钟。'
    },
    {
      headImg: '/product-yhsd.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '银河水滴',
      desc: '银河水滴是步态分析全球引领者，公司行业地位为全球领先、国内唯一，当前持有及在申专利合计270余项，拥有全球最高的步态识别精度和全球最大的步态数据库作为技术支撑，并参与行业标准制定。'
    },
    {
      headImg: '/product-bsf.png',
      color: 'rgba(171, 181, 186, 1)',
      name: '百赛飞',
      desc: '百赛飞是一家针对医用生物功能涂层全产业链的技术服务商，是全国首家集涂层液和涂覆设备一体的技术公司，公司产品和成套解决方案实现了对进口产品的替代和超越，改变国内行业企业一直依赖于国外企业并受制于人的局面。'
    },
    {
      headImg: '/product-brswyl.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '百迈生物医药',
      desc: '公司主要针对肿瘤免疫治疗这一热点方向，开发创新药物制剂，提出了一种简便可控有效的策略在体产生肿瘤疫苗，有望显著增效PD1等免疫疗法，适用于各种实体瘤，普适性强，具有广阔的市场前景。计划明年底进入临床二期，三年内估值有望突破40亿元。'
    },
    {
      headImg: '/product-whsw.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '伟禾生物',
      desc: '公司主要开发免疫领域基因诊断产品，包括：移植免疫产品、免疫疾病检测产品、药物精准使用、输血免疫检测产品，是国内唯一一家可提供全套移植诊断产品的公司，是国内唯一具备相关产品进口替代能力的公司。'
    },
    {
      headImg: '/product-bwy.png',
      color: 'rgba(65, 65, 65, 1)',
      name: '百望云',
      desc: '百望股份目前服务三大板块为大型集团客户提供从销项开票、进项抵扣到纳税申报的涉税业务全案服务。三大业务板块协同互联，形成了具有自主知识产权的核心技术体系，成为国内领先的全企业税务信息化解决方案提供商，公司业务范围覆盖中国、南美、东南亚等地区。'
    },
    {
      headImg: '/product-ynkj.png',
      color: 'rgba(146, 203, 227, 1)',
      name: '元年科技',
      desc: '国内成立时间最早的管理会计信息化服务公司，大股东为高瓴资本管理的基金。公司董事长是财政部首届管理会计咨询专家、中国会计学会信息化专业委员会副主任，现已由中金保荐团队启动IPO相关工作。'
    },
    {
      headImg: '/product-dzf.png',
      color: 'rgba(10, 37, 106, 1)',
      name: '大帐房',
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
  const res = await fetch(`http://127.0.0.1:7001/api/getArticleList`)
  const data = await res.json()
  let articleListType1 = [];
  let articleListType2 = [];
  data.data.articleList.map(t=>{
    t.IMG = 'http://141.164.38.217' + t.IMG
    t.CREATE_TIME = dateFormat("YYYY.mm.dd", new Date(t.CREATE_TIME))
    if (t.TYPE_NAME == '玖兆精选' && articleListType1.length < 2) {
      articleListType1.push(t)
    }
    if (t.TYPE_NAME == '项目动态' && articleListType2.length < 2) {
      articleListType2.push(t)
    }
  })
  const articleList = data.data.articleList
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
  let InitNav = ()=> {
    let list = ['nav-0-content','nav-1-content','nav-2-content','nav-3-content','nav-4-content','nav-5-content']
    list.forEach((e,index)=>{
      let scrollTop = document.documentElement.scrollTop || window.pageYOffset || document.body.scrollTop;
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
  return (
    <div className={styles.container}>
      <Head>
        <title>玖兆投资</title>
        <meta name="description" content="玖兆康乾投资管理有限公司成立于2016年5月，在北京、苏州、大连、西安、南京、成都、长沙等地设有分支机构，目前旗下管理多支基金，实际管理资金规模超过30亿元人民币。" /> 
        <meta name="keywords" content="玖兆投资" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        {/* 头部 */}
        <div className={styles.nav}>
          <div className={styles.navContainer}>
            <div id="nav-0" className={styles.navLogo}>
              <img src="/logo.png" />
            </div>
            <div id="navMenus" className={styles.navMenus}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div id="navList" className={styles.navItemList}>
              <div id="nav-1" className={styles.navItem} >
                投资策略
              </div>
              <div id="nav-2" className={styles.navItem} >
                团队介绍
              </div>
              <div id="nav-3" className={styles.navItem} >
                投资项目
              </div>
              <div id="nav-4" className={styles.navItem} >
                玖兆动态
              </div>
              <div id="nav-5" className={styles.navItem} >
                关于我们
              </div>
            </div>
          </div>
        </div>
        <div className={styles.viewConent}>
          <div id="nav-0-content" className={styles.banner}>
              <div className={styles.bannerContent}>
                <p className={styles.companyName}>玖兆投资</p>
                <p className={styles.companyDesc1}>经玖至兆 为您投资</p>
                <p className={styles.companyDesc2}>玖兆康乾投资管理有限公司成立于2016年5月，在北京、南京、成都、西安、大连、深圳、上海等地设有分支机构</p>
                <p className={styles.companyDesc2}>目前旗下管理多支基金，实际管理资金规模超过50亿元人民币。</p>
              </div>
          </div>
          <div id="nav-1-content" className={styles.touzicelue}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px'}} className={styles.touzicelueTitleBg}>投资策略</div>
            </div>
            <div className={styles.touzicelueImageList}>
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
            <div className={styles.touzicelueContent}>
              <p>在投资策略上，公司主要围绕硬科技领域项目开展投资，专注于高端装备制造、人工智能大数据、生物医药大健康、节能环保新材料、新一代信息技术、军民融合等高成长的新兴产业的投资及并购，投资风格是“精品+赋能+重仓”，核心优势是“专业精深+价值投资+全面赋能”。前期筛选优质的投资项目，后续为被投资企业提供专业、全面、管家式的投行服务，进行深度赋能。 </p><p style={{marginTop: '40px'}}>公司主要围绕《中国制造2025》、《国民经济和社会发展第十四个五年规划和2035年远景目标纲要》确定的方向以及我国在关键领域存在的短板和不足，重点投资于高端装备制造、人工智能与大数据、生物医药大健康、新能源新材料、新一代信息技术、军民融合等领域能够实现进口替代、自主可控、国际引领的项目。”</p>
            </div>
            <div className={styles.touzicelueStarList}>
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
              <div style={{zIndex:10, height: '52px', color: '#FFF'}} className={styles.touzicelueTitleBg}>团队介绍</div>
            </div>
            <div className={styles.teamList}>
              {
                teamData.map((t) =><div key={t.name} className={styles.teamItem}>
                  <Image
                    className={styles.teamHeadImg}
                    src={t.headImg}
                    alt="Picture of the touzicelue"
                    width={119}
                    height={119}
                  />
                  <p className={styles.teamName}>{t.name}</p>
                  <p className={styles.teamTag}>{t.tag}</p>
                  <p className={styles.teamDesc}>{t.desc}</p>
                </div>)
              }
            </div>
          </div>
          <div id="nav-3-content" className={styles.touzixiangmu}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px'}} className={styles.touzicelueTitleBg}>投资项目</div>
            </div>
            <div className={styles.productList}>
              {
                productData.map((t) =><div key={t.name}  className={styles.productItem}>
                  <div className={styles.productImg} style={{background: t.color}}><img src={t.headImg} /></div>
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
              <div className={styles.newsTypeTitle}>
                <div>玖兆精选</div>
                <div>项目动态</div>
              </div>
              <div className={styles.mixnewsContent}>
                <div className={styles.jingxuanContent}>
                  {
                    articleListType1.map((t) =>{if(t.TYPE_NAME==='玖兆精选') { return <Link key={t.id} href={`/post/${t.id}`}><div className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div></Link>} else {return ''}})
                  }
                  
                </div>
                <div className={styles.dongtaiContent}>
                  {
                    articleListType2.map((t) =>{if(t.TYPE_NAME==='项目动态') { return <Link key={t.id} href={`/post/${t.id}`}><div className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div></Link>} else {return ''}})
                  }
                </div>
              </div>
            </div>
            <div  className={styles.newsContent + ' ' +styles.newsContent900}>
              <div className={styles.mixnewsContent}>
                <div className={styles.jingxuanContent}>
                  <div>玖兆精选</div>
                  {
                    articleListType1.map((t) =>{if(t.TYPE_NAME==='玖兆精选') { return 
                      <Link key={t.id} href={`/post/${t.id}`}>
                    <div  className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div></Link>} else {return ''}})
                  }
                </div>
                <div className={styles.dongtaiContent}>
                  <div>项目动态</div>
                  {
                    articleListType2.map((t) =>{if(t.TYPE_NAME==='项目动态') { return 
                      <Link key={t.id} href={`/post/${t.id}`}>
                    <div  className={styles.postItem}>
                    <img src={t.IMG}/>
                    <div className={styles.postItemContent}>
                      <p className={styles.postItemCTitle}>{t.TITLE}</p>
                      <p className={styles.postItemCDesc}>{t.DESC}</p>
                      <p className={styles.postItemCTime}>{t.CREATE_TIME}</p>
                    </div>
                  </div></Link>} else {return ''}})
                  }
                </div>
              </div>
            </div>
          </div>
          <div id="nav-5-content" className={styles.lianxiwomen}>
            <div className={styles.touzicelueTitle}>
              <div style={{zIndex:9, height: '20px',background: '#E1C280'}} className={styles.touzicelueTitleBg}></div>
              <div style={{zIndex:10, height: '52px', color: '#FFF'}} className={styles.touzicelueTitleBg}>联系我们</div>
            </div>
            <p className={styles.lianxiwomenTel}>联系电话：010-53398289 <span>邮箱：zhaoling@jzcap.com</span></p>
            <div className={styles.lianxiwomendiv}></div>
              <div className={styles.lianxiwomenContent}>
                <div className={styles.lianxiwomenOther} style={{margin: '0 58px'}}>
                  <div style={{fontSize: '18px', marginBottom: '40px'}}>办公地址</div>
                  <div style={{fontSize: '15px', lineHeight: '15px'}}>
                     <p>北京：北京市东城区东长安街1号东方广场中办公楼C2座11层1108-09</p>
                     <p>南京：江苏省南京市雨花台区软件大道170-1号天溯科技园3号楼</p>
                     <p>成都：成都市成华区万科路9号万科魅力之城金库 三单元1415</p>
                     <p>西安：陕西省西安市雁塔区锦业一路58号嘉昱大厦B座9层</p>
                     <p>大连：辽宁省大连市中山区延安路9号一方大厦9层B</p>
                     <p>深圳：深圳市福田保税区长富金茂大厦一号楼609室</p>
                     <p>上海：上海市虹口区东大名路501号白玉兰广场办公楼</p>
                  </div>
                </div>
                <div className={styles.lianxiwomenOther} style={{margin: '0 58px'}}>
                  <div style={{fontSize: '18px', marginBottom: '40px'}}>官方公众号</div>
                  <div className="wechat">
                    <img src='/wechat.png' />
                  </div>
                </div>
              </div>
          </div>
          <div className='footerCopyRight'>
          Copyright (©) 2020 由 玖兆投资 提供技术支持!
          </div>
          <Script
            id="stripe-js"
            src="/jquery.min.js"
            onLoad={() => {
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
        </div>
      </main>
    </div>
  )
}
