import Head from 'next/head'
import Image from 'next/image'
import styles from '../../styles/Home.module.css'
import styleId from '../../styles/Id.module.css'
import Script from 'next/script'
import Link from 'next/link'

function Blog({ posts , preArtile, nextArtile, postsList}) {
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
    return (
      <div className={styles.container} onLoad={initPage}>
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
            <img src="/banner1.jpg"></img>
          </div>
          <div className={styleId.content}>
            <p className={styleId.title}>{posts.TITLE}</p>
            <p className={styleId.contenTimeDiv}><span className={styleId.contenTimeTag}>原创</span> <span className={styleId.contenTime}>玖兆投资 { dateFormat("YYYY年mm月dd日", new Date(posts.CREATE_TIME))}</span></p>
            <div className={styleId.contentDescDiv}>
              <div className={styleId.contentDescIcon}>
                <img src="/aticle-title.png"/>
              </div>
              <div className={styleId.contentDesc}>
              {posts.DESC}
              </div>
            </div>
            <div className={styleId.contentTextDiv} dangerouslySetInnerHTML={{__html: posts.CONTENT}}>
            </div>
            <div className={styleId.contentFooter}>
              <img src="/aticle-footer.png"/>
            </div>
          </div>
          <div className={styleId.pagesDiv}>
            <div className={styleId.content +' '+ styleId.pagesContent}>
              <Link href={`/post/${preArtile.id}`}>
                <div className={styleId.pagesPre}>
                  <div className={styleId.pageButton}>
                    上一篇
                  </div>
                  <div className={styleId.pageTitle}>
                    {preArtile.TITLE}
                  </div>
                </div>
              </Link>
              <Link href={`/post/${nextArtile.id}`}>
                <div className={styleId.pageButtonNext}>
                  <div className={styleId.pageButton}>
                    下一篇
                  </div>
                  <div className={styleId.pageTitle}>
                    {nextArtile.TITLE}
                  </div>
                </div>
              </Link>
            </div>
          </div>
          <div className={styleId.content}>
              <div className={styleId.likesArticle}>
                猜你喜欢
              </div>
              <div className={styleId.likesArticleList}>
                {
                  postsList.map((t) =>
                  <Link key={t.id} href={`/post/${t.id}`}>
                    <div   className={styleId.productItem}>
                      <div className={styleId.productImg}><img src={t.IMG} /></div>
                      <div className={styleId.likesArticleContent}>
                        <p className={styleId.productDesc + ' TextWidthScope8'}>{t.TITLE}</p>
                      </div>
                    </div>
                  </Link>
                  )
                }
              </div>
            </div>
        </main>
        <div className='footerCopyRight'>
          Copyright (©) 2020 由 玖兆投资 提供技术支持!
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
    let currentArtile = {}
    let preArtile = {}
    let nextArtile = {}
    data.data.articleList.forEach((t,index)=>{
      t.IMG = 'http://141.164.38.217' + t.IMG
      if(parseInt(t.id) === parseInt(context.params.id)) {
        currentArtile = t;
        let preIndex = index-1;
        let nextIndex = index+1;
        if(index == 0) {
          preIndex = data.data.articleList.length -1;
          
        }
        if (index == data.data.articleList.length -1) {
          nextIndex = 0;
        }
        preArtile = data.data.articleList[preIndex];
        nextArtile = data.data.articleList[nextIndex];
      }
    })
    const posts = currentArtile
    function getRandomArrayElements(arr, count) {
        var shuffled = arr.slice(0), i = arr.length, min = i - count, temp, index;
        while (i-- > min) {
            index = Math.floor((i + 1) * Math.random());
            temp = shuffled[index];
            shuffled[index] = shuffled[i];
            shuffled[i] = temp;
        }
        return shuffled.slice(min);
    }
    const postsList = getRandomArrayElements(data.data.articleList, 6)
  
    return {
      props: {
        posts,
        preArtile,
        nextArtile,
        postsList
      },
      // Next.js will attempt to re-generate the page:
      // - When a request comes in
      // - At most once every 10 seconds
      revalidate: 10, // In seconds
    }
  }
  
  // This function gets called at build time on server-side.
  // It may be called again, on a serverless function, if
  // the path has not been generated.
  export async function getStaticPaths() {
    const res = await fetch('http://127.0.0.1:7001/api/getArticleList')
    const data = await res.json()
    const posts = data.data.articleList
    // Get the paths we want to pre-render based on posts
    const paths = posts.map((post) => ({
      params: { id: ''+post.id },
    }))
  
    // We'll pre-render only these paths at build time.
    // { fallback: blocking } will server-render pages
    // on-demand if the path doesn't exist.
    return { paths, fallback: 'blocking' }
  }
  
  export default Blog