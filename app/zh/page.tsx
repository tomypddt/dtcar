import {guides, guidePath} from "@/app/data/guides";
import { PageHero, SubPage } from "../components/Subpage";
import { pageMetadata, profileLanguages } from "@/app/data/site";

export const metadata = pageMetadata({
  path: "/zh/",
  title: "关于 DT Car 菲律宾 | 汽车买卖与车队服务",
  description: "了解 DT Car 在菲律宾的汽车业务，包括 VinFast 新车、二手车评估、售后维修、Green GSM 车队项目与充电站选址。可联系中文团队预约在帕赛会面。",
  locale: "zh_CN",
  languages: profileLanguages,
});

const fields=[["VinFast 合作","在菲律宾提供汽车销售咨询、交付、技术服务和维修合作伙伴提供的售后支持。"],["汽车服务","新车及二手车采购、检测、交易、维修、保养、租赁和司机服务。"],["Green GSM","参与 Green GSM 及 LimoGreen 车队项目，包括软件、SIM 行车记录仪、计价器、贴纸、司机招聘、租赁和车辆销售。"],["V-Green 基础设施","提供选址、业主沟通、技术勘察与施工协调，具体范围按项目确认。"],["项目实施","提供本地协调、现场安装、办公室装饰、质量控制和多地点项目实施。"],["DT Tour","为个人、家庭及团队提供灵活的菲律宾旅游、私人用车和本地支持。"]];
fields.push(["驾驶与驾照咨询","提供越南语驾驶课程及驾照手续咨询。报名之前，请确认资格、所需资料及本人到场要求。"]);
const leaders=[["/images/profile-leader-john.jpg","John Nguyen","首席执行官"],["/images/profile-leader-lisa.jpg","Lisa Dong","市场与公共关系部总监"],["/images/profile-leader-tomy.jpg","Tomy Pham","项目控制经理"]];
export default function ChinesePage(){return <SubPage profile>
<PageHero label="DT CAR 菲律宾" title="关于 DT Car 菲律宾" text="连接汽车、绿色出行、基础设施、项目执行与旅游的菲律宾本地合作伙伴。" image="/images/6677E51B-6A07-41EA-A0D6-81F5692DE7A6.jpeg"/>
<section className="aboutOverview"><div><p className="eyebrow">关于我们</p><h2>值得信赖的菲律宾本地执行伙伴。</h2></div><div><p>DT Car 是一家在菲律宾经营汽车和服务业务的多元化公司。业务包括新车及二手车交易、汽车租赁和司机服务、维修保养、项目承包以及旅游服务。</p><p>DT Car 与在菲律宾发展的越南及国际企业合作，结合本地市场经验、合作伙伴网络与专业项目管理，将合作协议转化为可衡量的现场成果。</p></div></section>
<section className="aboutVision"><article><span>愿景</span><h3>值得信赖的增长伙伴</h3><p>成为菲律宾领先的多元汽车与服务企业。</p></article><article><span>使命</span><h3>综合解决方案</h3><p>以信任、质量和奉献为基础，提供综合服务。</p></article><figure><img src="/images/3DD3712B-4470-467B-9924-8B588C36DFBE.jpeg" alt="Lisa Dong 出席 VinFast 签约仪式"/><figcaption>Lisa Dong 出席 VinFast 与 DT Car 签约仪式</figcaption></figure></section>
<section className="profileMetrics"><article><strong>汽车</strong><span>销售与采购</span></article><article><strong>服务</strong><span>维修协调</span></article><article><strong>项目</strong><span>车队与基础设施</span></article><article><strong>旅行</strong><span>菲律宾私人行程</span></article></section>
<section className="aboutAreas"><p className="eyebrow">业务领域</p><h2>一个本地团队，七项协同能力。</h2><div>{fields.map(([t,d],i)=><article key={t}><span>{String(i+1).padStart(2,"0")}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
<section className="profileGrowth"><div><p className="eyebrow">合同与合作伙伴</p><h2>从签约到实际运营。</h2><p>DT Car 已与 VinFast、Green GSM、V-Green 及菲律宾本地合作伙伴签署并执行多项合作协议。</p></div><div className="growthPhotos"><img src="/images/vinfast-signing-primary.jpeg" alt="DT Car 与 VinFast 签约"/><img src="/images/3C6CC438-ADE7-4E76-B073-117DB97C78A0.jpeg" alt="Green GSM 车队"/></div></section>
<section className="aboutCommitment"><div><p className="eyebrow">我们的承诺</p><h2>透明、定制、负责。</h2></div><div className="commitmentList"><article><strong>透明价格</strong><p>提供有竞争力且无隐藏费用的清晰报价。</p></article><article><strong>详细计划</strong><p>根据客户目标和市场要求制定方案。</p></article><article><strong>全流程管理</strong><p>从计划到验收控制进度、质量和成本。</p></article><article><strong>客户导向</strong><p>创造长期、可持续价值。</p></article></div></section>
<section className="leadership aboutLeadership"><p className="eyebrow">管理团队</p><h2>DT Car 管理层。</h2><div className="leaderGrid">{leaders.map(([src,n,r])=><article key={n}><div className="leaderPortrait"><img src={src} alt={n}/></div><h3>{n}</h3><p className="leaderRole">{r}</p></article>)}</div></section>
<section className="aboutContact"><p className="eyebrow">联系我们</p><h2>与 DT Car 沟通。</h2><p>中文客户可通过我们的官方中文 Facebook 页面咨询。</p><div><a href="tel:+639498768888">+63 949 876 8888</a><a href="tel:+639060185666">+63 906 018 5666</a><a href="mailto:management@dtcar.ph">management@dtcar.ph</a><a href="https://www.facebook.com/profile.php?id=61552426496371" target="_blank" rel="noreferrer">中文咨询</a></div></section>
<section className="detailIntro"><div><h2>菲律宾用车中文指南</h2><ul>{guides.filter(g=>g.lang === "zh-Hans").map(g=><li key={g.slug}><a href={guidePath(g.slug)}>{g.title}</a></li>)}</ul></div></section></SubPage>}
