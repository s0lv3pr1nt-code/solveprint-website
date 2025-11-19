
import { RouteObject } from 'react-router-dom';

// Direct imports for all pages to prevent loading issues
import HomePage from '../pages/home/page';
import AboutPage from '../pages/about/page';
import ContactPage from '../pages/contact/page';
import SalesPage from '../pages/sales/page';
import RentalsPage from '../pages/rentals/page';
import PhotocopierLeasingPage from '../pages/photocopier-leasing/page';
import SolutionsPage from '../pages/solutions/page';
import ServicesPage from '../pages/services/page';
import ServicePage from '../pages/service/page';
import NotFoundPage from '../pages/NotFound';

// Service pages
import RepairServicesPage from '../pages/services/repair/page';
import MaintenanceServicesPage from '../pages/services/maintenance/page';
import InstallationServicesPage from '../pages/services/installation/page';
import SupportServicesPage from '../pages/services/support/page';
import EducationServicesPage from '../pages/services/education/page';
import DocumentManagementPage from '../pages/services/document-management/page';
import PaperCutPage from '../pages/services/papercut/page';
import ManagedPrintServicesPage from '../pages/services/managed-print-services/page';

// Direct imports for area pages to prevent white screen issues
import CityOfLondonPage from '../pages/areas/city-of-london/page';
import CanaryWharfPage from '../pages/areas/canary-wharf/page';
import WestminsterPage from '../pages/areas/westminster/page';
import HolbornPage from '../pages/areas/holborn/page';
import ShoreditchPage from '../pages/areas/shoreditch/page';
import LondonBridgePage from '../pages/areas/london-bridge/page';
import BarnetPage from '../pages/areas/barnet/page';
import CroydonPage from '../pages/areas/croydon/page';
import RedbridgePage from '../pages/areas/redbridge/page';
import WandsworthPage from '../pages/areas/wandsworth/page';
import HarrowPage from '../pages/areas/harrow/page';
import KingstonPage from '../pages/areas/kingston/page';
import LambethPage from '../pages/areas/lambeth/page';
import NewhamPage from '../pages/areas/newham/page';
import LondonPage from '../pages/areas/london/page';
import BirminghamPage from '../pages/areas/birmingham/page';
import ManchesterPage from '../pages/areas/manchester/page';
import BristolPage from '../pages/areas/bristol/page';
import EdinburghPage from '../pages/areas/edinburgh/page';
import LiverpoolPage from '../pages/areas/liverpool/page';
import SheffieldPage from '../pages/areas/sheffield/page';
import GlasgowPage from '../pages/areas/glasgow/page';
import LeedsPage from '../pages/areas/leeds/page';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/about',
    element: <AboutPage />
  },
  {
    path: '/contact',
    element: <ContactPage />
  },
  {
    path: '/sales',
    element: <SalesPage />
  },
  {
    path: '/rentals',
    element: <RentalsPage />
  },
  {
    path: '/photocopier-leasing',
    element: <PhotocopierLeasingPage />
  },
  {
    path: '/service',
    element: <ServicePage />
  },
  {
    path: '/services',
    element: <ServicesPage />
  },
  {
    path: '/services/installation',
    element: <InstallationServicesPage />
  },
  {
    path: '/services/maintenance',
    element: <MaintenanceServicesPage />
  },
  {
    path: '/services/repair',
    element: <RepairServicesPage />
  },
  {
    path: '/services/support',
    element: <SupportServicesPage />
  },
  {
    path: '/services/managed-print-services',
    element: <ManagedPrintServicesPage />
  },
  {
    path: '/services/document-management',
    element: <DocumentManagementPage />
  },
  {
    path: '/services/papercut',
    element: <PaperCutPage />
  },
  {
    path: '/services/education',
    element: <EducationServicesPage />
  },
  {
    path: '/solutions',
    element: <SolutionsPage />
  },
  {
    path: '/areas/barnet',
    element: <BarnetPage />
  },
  {
    path: '/areas/canary-wharf',
    element: <CanaryWharfPage />
  },
  {
    path: '/areas/city-of-london',
    element: <CityOfLondonPage />
  },
  {
    path: '/areas/croydon',
    element: <CroydonPage />
  },
  {
    path: '/areas/harrow',
    element: <HarrowPage />
  },
  {
    path: '/areas/holborn',
    element: <HolbornPage />
  },
  {
    path: '/areas/kingston',
    element: <KingstonPage />
  },
  {
    path: '/areas/lambeth',
    element: <LambethPage />
  },
  {
    path: '/areas/london-bridge',
    element: <LondonBridgePage />
  },
  {
    path: '/areas/newham',
    element: <NewhamPage />
  },
  {
    path: '/areas/redbridge',
    element: <RedbridgePage />
  },
  {
    path: '/areas/shoreditch',
    element: <ShoreditchPage />
  },
  {
    path: '/areas/wandsworth',
    element: <WandsworthPage />
  },
  {
    path: '/areas/westminster',
    element: <WestminsterPage />
  },
  {
    path: '/areas/london',
    element: <LondonPage />
  },
  {
    path: '/areas/birmingham',
    element: <BirminghamPage />
  },
  {
    path: '/areas/manchester',
    element: <ManchesterPage />
  },
  {
    path: '/areas/bristol',
    element: <BristolPage />
  },
  {
    path: '/areas/edinburgh',
    element: <EdinburghPage />
  },
  {
    path: '/areas/liverpool',
    element: <LiverpoolPage />
  },
  {
    path: '/areas/sheffield',
    element: <SheffieldPage />
  },
  {
    path: '/areas/glasgow',
    element: <GlasgowPage />
  },
  {
    path: '/areas/leeds',
    element: <LeedsPage />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

export default routes;
