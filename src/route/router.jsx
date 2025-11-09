import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/root";
import Home from "../pages/home"; 
import Analytics from "../pages/analytics";
import ReportsSales from "../pages/reports-sales";
import ReportsLeads from "../pages/reports-leads";
import ReportsProject from "../pages/reports-project";
import AppsChat from "../pages/apps-chat";
import LayoutApplications from "../layout/layoutApplications";
import AppsEmail from "../pages/apps-email";
import ReportsTimesheets from "../pages/reports-timesheets";
import LoginCover from "../pages/login-cover";
import AppsTasks from "../pages/apps-tasks";
import AppsNotes from "../pages/apps-notes";
import AppsCalender from "../pages/apps-calender";
import AppsStorage from "../pages/apps-storage";
import Proposalist from "../pages/proposal-list";
import CustomersList from "../pages/customers-list";
import ProposalView from "../pages/proposal-view";
import ProposalEdit from "../pages/proposal-edit";
import LeadsList from "../pages/leadsList";
import CustomersView from "../pages/customers-view";
import CustomersCreate from "../pages/customers-create";
import ProposalCreate from "../pages/proposal-create";
import LeadsView from "../pages/leads-view";
import LeadsCreate from "../pages/leads-create";
import PaymentList from "../pages/payment-list";
import PaymentView from "../pages/payment-view/";
import PaymentCreate from "../pages/payment-create";
import ProjectsList from "../pages/projects-list";
import ProjectsView from "../pages/projects-view";
import ProjectsCreate from "../pages/projects-create";
import SettingsGaneral from "../pages/settings-ganeral";
import LayoutSetting from "../layout/layoutSetting";
import SettingsSeo from "../pages/settings-seo";
import SettingsTags from "../pages/settings-tags";
import SettingsEmail from "../pages/settings-email";
import SettingsTasks from "../pages/settings-tasks";
import SettingsLeads from "../pages/settings-leads";
import SettingsMiscellaneous from "../pages/settings-miscellaneous";
import SettingsRecaptcha from "../pages/settings-recaptcha";
import SettingsLocalization from "../pages/settings-localization";
import SettingsCustomers from "../pages/settings-customers";
import SettingsGateways from "../pages/settings-gateways";
import SettingsFinance from "../pages/settings-finance";
import SettingsSupport from "../pages/settings-support";
import LayoutAuth from "../layout/layoutAuth";
import LoginMinimal from "../pages/login-minimal";
import LoginCreative from "../pages/login-creative";
import RegisterCover from "../pages/register-cover";
import RegisterMinimal from "../pages/register-minimal";
import RegisterCreative from "../pages/register-creative";
import ResetCover from "../pages/reset-cover";
import ResetMinimal from "../pages/reset-minimal";
import ResetCreative from "../pages/reset-creative";
import ErrorCover from "../pages/error-cover";
import ErrorCreative from "../pages/error-creative";
import ErrorMinimal from "../pages/error-minimal";
import OtpCover from "../pages/otp-cover";
import OtpMinimal from "../pages/otp-minimal";
import OtpCreative from "../pages/otp-creative";
import MaintenanceCover from "../pages/maintenance-cover";
import MaintenanceMinimal from "../pages/maintenance-minimal";
import MaintenanceCreative from "../pages/maintenance-creative";
import HelpKnowledgebase from "../pages/help-knowledgebase";
import WidgetsLists from "../pages/widgets-lists";
import WidgetsTables from "../pages/widgets-tables";
import WidgetsCharts from "../pages/widgets-charts";
import WidgetsStatistics from "../pages/widgets-statistics";
import WidgetsMiscellaneous from "../pages/widgets-miscellaneous";
import PrivateRoute from "../components/PrivateRoute";
import PublicRoute from "../components/PublicRoute";
import CategoriesList from "src/pages/categories-list";
import CategoriesView from "src/pages/categories-view";
import CategoriesCreate from "src/pages/categories-create";
import CategoriesEdit from "src/pages/categories-edit";
import SubCategoriesList from "src/pages/subcategories-list";
import SubCategoriesView from "src/pages/subcategories-view";
import SubCategoriesCreate from "src/pages/subcategories-create ";
import SubCategoriesEdit from "src/pages/subcategories-edit";
import ProductsList from "src/pages/products-list";
import ProductsView from "src/pages/products-view";
import ProductsCreate from "src/pages/products-create";
import ProductsEdit from "src/pages/products-edit";
import ProductUnitCreate from "src/pages/productunit-create ";
import CustomersChangePassword from "src/pages/customers-changepassword";
import NewOrdersList from "src/pages/neworders-list";
import ProcessingOrdersList from "src/pages/processingorders-list";
import CancelOrdersList from "src/pages/cancelorders-list";
import ClosedOrdersList from "src/pages/closedorders-list";
import NewOrdersView from "src/pages/neworders-view";
import ProcessingOrdersView from "src/pages/processingorders-view";
import ClosedOrdersView from "src/pages/closedorders-view";
import CancelOrdersView from "src/pages/cancelorders-view";
import ChangePasword from "src/pages/change-password";
import ResetPassword from "src/pages/reset-password";
import InvoiceOrdersList from "src/pages/invoiceorders-list";
 
export const router = createBrowserRouter([
 {
    path: "/",
    element: <PrivateRoute />,
    children: [
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path:"/changepassword",
                element:<ChangePasword/>
            },
            {
                path: "/dashboards/analytics",
                element: <Analytics />
            },
            {
                path: "/reports/sales",
                element: <ReportsSales />
            },
            {
                path: "/reports/leads",
                element: <ReportsLeads />
            },
            {
                path: "/reports/project",
                element: <ReportsProject />
            },
            {
                path: "/reports/timesheets",
                element: <ReportsTimesheets />
            },
            {
                path: "/proposal/list",
                element: <Proposalist />
            },
            {
                path: "/proposal/view",
                element: <ProposalView />
            },
            {
                path: "/proposal/edit",
                element: <ProposalEdit />
            },
            {
                path: "/proposal/create",
                element: <ProposalCreate />
            },
            {
                path: "/payment/list",
                element: <PaymentList />
            },
            {
                path: "/payment/view",
                element: <PaymentView />
            },
            {
                path: "/payment/create",
                element: <PaymentCreate />
            },
            {
                path: "/categories/list",
                element: <CategoriesList />
            },
            {
                path: "/categories/view/:id",
                element: <CategoriesView/>
            },
            {
                path: "/categories/create",
                element: <CategoriesCreate/>
            },
            {
                path: "/categories/edit/:id",
                element: <CategoriesEdit/>
            },
            {
                path: "/subcategories/list",
                element: <SubCategoriesList/>
            },
            {
                path: "/subcategories/view/:id",
                element: <SubCategoriesView/>
            },
            {
                path: "/subcategories/create",
                element: <SubCategoriesCreate/>
            },
            {
                path: "/subcategories/edit/:id",
                element: <SubCategoriesEdit/>
            },
            {
                path: "/products/list",
                element: <ProductsList/>
            },
            {
                path: "/products/view/:id/:unitId",
                element: <ProductsView/>
            },
            {
                path: "/products/create",
                element: <ProductsCreate/>
            },
            {
                path: "/productunit/create",
                element: <ProductUnitCreate/>
            },
            {
                path: "/products/edit/:id/:unitId",
                element: <ProductsEdit/>
            },
            {
                path: "/customers/list",
                element: <CustomersList />
            },
            {
                path: "/customers/view/:id",
                element: <CustomersView />
            },
            {
                path: "/customers/create",
                element: <CustomersCreate />
            },
            {
                path: "/customers/edit/:id",
                element: <CustomersCreate />
            },
            {
                path: "/customers/changepassword/:id",
                element: <CustomersChangePassword />
            },
            {
                path: "/neworders/list",
                element: <NewOrdersList />
            },
            {
                path: "/neworders/view/:id",
                element: <NewOrdersView />
            },
            {
                path: "/processingorders/list",
                element: <ProcessingOrdersList />
            },
            {
                path: "/processingorders/view/:id",
                element: <ProcessingOrdersView />
            },
            {
                path: "/canceledorders/list",
                element: <CancelOrdersList />
            },
            {
                path: "/canceldorders/view/:id",
                element: <CancelOrdersView />
            },
            {
                path: "/closedorders/list",
                element: <ClosedOrdersList />
            },
            {
                path: "/closedorders/view/:id",
                element: <ClosedOrdersView />
            },
             {
                path: "/:page/orderinvoice/:id",
                element: <InvoiceOrdersList />
            },
            {
                path: "/leads/list",
                element: <LeadsList />
            },
            {
                path: "/leads/view",
                element: <LeadsView />
            },
            {
                path: "/leads/create",
                element: <LeadsCreate />
            },
            {
                path: "/projects/list",
                element: <ProjectsList />
            },
            {
                path: "/projects/view",
                element: <ProjectsView />
            },
            {
                path: "/projects/create",
                element: <ProjectsCreate />
            },
            {
                path: "/widgets/lists",
                element: <WidgetsLists />
            },
            {
                path: "/widgets/tables",
                element: <WidgetsTables />
            },
            {
                path: "/widgets/charts",
                element: <WidgetsCharts/>
            },
            {
                path: "/widgets/statistics",
                element: <WidgetsStatistics/>
            },
            {
                path: "/widgets/miscellaneous",
                element: <WidgetsMiscellaneous/>
            },
            {
                path: "/help/knowledgebase",
                element: <HelpKnowledgebase />
            },

        ]
    },
    {
        path: "/",
        element: <LayoutApplications />,
        children: [
            {
                path: "/applications/chat",
                element: <AppsChat />
            },
            {
                path: "/applications/email",
                element: <AppsEmail />
            },
            {
                path: "/applications/tasks",
                element: <AppsTasks />
            },
            {
                path: "/applications/notes",
                element: <AppsNotes />
            },
            {
                path: "/applications/calender",
                element: <AppsCalender />
            },
            {
                path: "/applications/storage",
                element: <AppsStorage />
            },
        ]
    },
    {
        path: "/",
        element: <LayoutSetting />,
        children: [
            {
                path: "/settings/ganeral",
                element: <SettingsGaneral />
            },
            {
                path: "/settings/seo",
                element: <SettingsSeo />
            },
            {
                path: "/settings/tags",
                element: <SettingsTags />
            },
            {
                path: "/settings/email",
                element: <SettingsEmail />
            },
            {
                path: "/settings/tasks",
                element: <SettingsTasks />
            },
            {
                path: "/settings/leads",
                element: <SettingsLeads />
            },
            {
                path: "/settings/Support",
                element: <SettingsSupport />
            },
            {
                path: "/settings/finance",
                element: <SettingsFinance />
            },
            {
                path: "/settings/gateways",
                element: <SettingsGateways />
            },
            {
                path: "/settings/customers",
                element: <SettingsCustomers />
            },
            {
                path: "/settings/localization",
                element: <SettingsLocalization />
            },
            {
                path: "/settings/recaptcha",
                element: <SettingsRecaptcha />
            },
            {
                path: "/settings/miscellaneous",
                element: <SettingsMiscellaneous />
            },
        ]
    },
    
   ],
  },
  {
    path: "/",
    element: <PublicRoute />,
    children:[
    {
        path: "/",
        element: <LayoutAuth />,
        children: [
            {
                path: "/authentication/login/cover",
                element: <LoginCover />
            },
            {
                path: "/authentication/login/minimal",
                element: <LoginMinimal />
            },
            {
                path: "/login",
                element: <LoginCreative />
            },
            {
                path: "/authentication/register/cover",
                element: <RegisterCover />
            },
            {
                path: "/authentication/register/minimal",
                element: <RegisterMinimal />
            },
            {
                path: "/authentication/register/creative",
                element: <RegisterCreative />
            },
            {
                path: "/authentication/reset/cover",
                element: <ResetCover />
            },
            {
                path: "/authentication/reset/minimal",
                element: <ResetMinimal />
            },
            {
                path: "/authentication/reset/creative",
                element: <ResetCreative />
            }, 
            {
                path: "/forgot-confirm-password/:id",
                element: <ResetPassword/>
            },
            {
                path: "/authentication/404/cover",
                element: <ErrorCover />
            },
            {
                path: "/authentication/404/minimal",
                element: <ErrorMinimal />
            },
            {
                path: "/authentication/404/creative",
                element: <ErrorCreative />
            },
            {
                path: "/authentication/verify/cover",
                element: <OtpCover />
            },
            {
                path: "/authentication/verify/minimal",
                element: <OtpMinimal />
            },
            {
                path: "/authentication/verify/creative",
                element: <OtpCreative />
            },
            {
                path: "/authentication/maintenance/cover",
                element: <MaintenanceCover />
            },
            {
                path: "/authentication/maintenance/minimal",
                element: <MaintenanceMinimal />
            },
            {
                path: "/authentication/maintenance/creative",
                element: <MaintenanceCreative />
            },
        ],
    },
   ],
  },
])