import { DashboardOutlined, SolutionOutlined } from "@ant-design/icons";
import util from "../../utils/util";
import Dashboard from "../pages/Dashboard";
import Query from "../pages/Query";
import Banner from "../pages/Banners";
import Services from "../pages/Services";
import Industries from "../pages/Industries";
import Homepage from "../pages/Homepage";
import FeaturedProjects from "../pages/FeaturedProjects";
import Testimonials from "../pages/Testimonials";
import Gallery from "../pages/Gallery";
import Blogs from "../pages/Blogs";
import Logo from "../pages/Logo";
import Team from "../pages/Team";
import CustomerFeedback from "../pages/CustomerFeedback";
import ContactUs from "../pages/ContactUs";

const routes = [
  {
    title: "Dashboard",
    icon: DashboardOutlined,
    url: "/",
    component: Dashboard,
  },
  {
    title: "Homepage",
    icon: DashboardOutlined,
    url: "/homepage",
    component: Homepage,
  },
  {
    title: "Logo",
    icon: DashboardOutlined,
    url: "/logo",
    component: Logo,
  },
  {
    title: "Services",
    icon: DashboardOutlined,
    url: "/services",
    component: Services,
  },
  {
    title: "Industries",
    icon: DashboardOutlined,
    url: "/industries",
    component: Industries,
  },
  {
    title: "FeaturedProjects",
    icon: DashboardOutlined,
    url: "/featuredProjects",
    component: FeaturedProjects,
  },
  {
    title: "CustomerFeedbacks",
    icon: DashboardOutlined,
    url: "/customerfeedback",
    component: CustomerFeedback,
  },
  {
    title: "Testimonials",
    icon: DashboardOutlined,
    url: "/testimonials",
    component: Testimonials,
  },
  {
    title: "Gallery",
    icon: DashboardOutlined,
    url: "/gallery",
    component: Gallery,
  },
  {
    title: "Blogs",
    icon: DashboardOutlined,
    url: "/blogs",
    component: Blogs,
  },

  {
    title: "ContactUs",
    icon: DashboardOutlined,
    url: "/contactus",
    component: ContactUs,
  },
  {
    title: "Banner",
    icon: DashboardOutlined,
    url: "/banner",
    component: Banner,
  },
  {
    title: "Career",
    icon: DashboardOutlined,
    url: "/Career",
    component: Banner,
  },

  { title: "Query", icon: DashboardOutlined, url: "/query", component: Query },
].filter((v) => !v.hidden && (!v.children || v.children.length > 0));

export default routes;
