import Head from 'next/head'
import styles from '../styles/Home.module.css'
import styleId from '../styles/articlelist.module.css'
import Script from 'next/script'
import Link from 'next/link'

function Blog({ postsList}) {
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
    let initPage = ()=>{let list = ['nav-0','nav-1','nav-2','nav-3','nav-4','nav-5']
        list.forEach((e,index)=>{
          // 绑定点击事件
          document.getElementById(e).onclick=(event)=>{
            window.location.href = `/?click=${e}`
          };  
        })
        document.getElementById('navMenus').onclick=(event)=>{
          if (document.getElementById('navList').style.display == 'none') {
            document.getElementById('navList').style.display = 'flex';
          } else {
            document.getElementById('navList').style.display = 'none';
          }
          
      }}
      function openUrl (url){
        window.open(url)
      }
    return (
      <div className={styles.container} onLoad={initPage}>
        <Head>
          <title>玖兆投资</title>
          <meta name="description" content="玖兆康乾投资管理有限公司成立于2016年5月，在北京、上海、深圳、广州、南京、成都、大连、西安等地设有分支机构，目前旗下管理多支基金，实际管理资金规模超过30亿元人民币。" /> 
          <meta name="keywords" content="玖兆投资" />
          <link rel="icon" href="/favicon.ico" />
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
          <div className={styleId.banner}>
            <img src="https://ess-website-img.oss-accelerate.aliyuncs.com/banner2.jpg"></img>
          </div>
          <div className={styleId.content}>
              <div className={styleId.likesArticle}>
                玖兆精选
              </div>
              <div className={styleId.likesArticleListDiv}>
                <div className={styleId.likesArticleList}>
                {
                  postsList.map((t) =>
                    <div key={t.id} onClick={()=>{openUrl(t.LINK)}} className={styleId.productItem}>
                      <div className={styleId.productImg}><img src={t.IMG} /></div>
                      <div className={styleId.likesArticleContent}>
                        <p className={styleId.productDesc + ' TextWidthScope2'}>{t.TITLE}</p>
                        <p className={styleId.productDescText + ' TextWidthScope3'}>{t.DESC}</p>
                        <p className={styleId.productDescTime}>{dateFormat('YYYY年mm月dd日', new Date(t.CREATE_TIME))}</p>
                      </div>
                    </div>
                  )
                }
                </div>
              </div>
            </div>
        </main>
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
              let list = ['nav-0','nav-1','nav-2','nav-3','nav-4','nav-5']
              list.forEach((e,index)=>{
                // 绑定点击事件
                document.getElementById(e).onclick=(event)=>{
                  window.location.href = `/?click=${e}`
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
    )
  }
  
  // This function gets called at build time on server-side.
  // It may be called again, on a serverless function, if
  // revalidation is enabled and a new request comes in
  export async function getStaticProps(context) {
    const res = await fetch('http://127.0.0.1:7001/api/getArticleList')
    const data = await res.json()
    let postsList = []
    data.data.articleList.forEach((t)=>{
      t.IMG = 'https://ess-website-img.oss-accelerate.aliyuncs.com' + t.IMG.replace('/img/ueditor', '') + '?x-oss-process=image/resize,w_300'
      if (t.TYPE_NAME === '玖兆精选') {
        postsList.push(t)
      }
    })
  
    return {
      props: {
        postsList
      },
      // Next.js will attempt to re-generate the page:
      // - When a request comes in
      // - At most once every 10 seconds
      revalidate: 10, // In seconds
    }
  }
  
  export default Blog