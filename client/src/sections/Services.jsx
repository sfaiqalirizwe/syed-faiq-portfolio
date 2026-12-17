import SectionTitle from '../components/SectionTitle'
import { Code2, Database, LayoutDashboard, CreditCard, ShieldCheck, Rocket, Wrench } from 'lucide-react'
const services=[
 [Code2,'Custom Full Stack Apps','Complete web products built around your workflow.'],
 [Database,'REST API Development','Clean, structured APIs for web and mobile apps.'],
 [LayoutDashboard,'Admin Dashboards','Useful dashboards to manage content and operations.'],
 [CreditCard,'Payment Integration','Checkout and payment flows with Stripe.'],
 [ShieldCheck,'Authentication Systems','Protected routes, roles and secure sessions.'],
 [Rocket,'Deployment & Launch','Get your app online with a clear deployment setup.'],
 [Wrench,'Maintenance & Upgrades','Improve, fix and extend an existing product.']
]
export default function Services(){return <section className="section container" id="services"><SectionTitle eyebrow="WHAT I CAN DO" title={<>From first screen to <span className="gradient-text">production.</span></>} text="Flexible development support for founders, businesses and growing teams."/><div className="services-grid">{services.map(([Icon,title,desc],i)=><div className="service-card" key={title}><div className="service-top"><span className="service-icon"><Icon size={21}/></span><small>0{i+1}</small></div><h3>{title}</h3><p>{desc}</p><a href="#contact">Discuss a project <span>↗</span></a></div>)}</div></section>}
