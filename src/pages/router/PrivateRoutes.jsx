import Dashboard from "../Private/dashBoard/Dashboard";
import Production from "../Production";
import Reports from "../Reports";

import ChartOfAccount from "../accounts/ChartOfAccount";
import Customers from "../customerVendor/Customers";
import Suppliers from "../customerVendor/Suppliers";
import Transactions from "../transactions/Transactions";
import PurchaseInvoice from "../transactions/PurchaseInvoice";
import SalesInvoice from "../transactions/SalesInvoice";
import InvoiceView from "../transactions/InvoiceView";
import OrderPanel from "../transactions/OrderPanel";
import ProductInventory from "../product/ProductInventory";
import DisplayReports from "../reports/DisplayReports";
import SettingPage from "../settings/SettingPage";
import InvoiceDesigner from "../../features/invoiceDesigner/InvoiceDesigner";
import UserProfile from "../user/userProfile";

const PrivateRoutes = [
  { path: "/", element: <Dashboard /> },
  { path: "/profile", element: <UserProfile /> },

  // Chart of Account
  { path: "/accounts/chart-of-account", element: <ChartOfAccount /> },

  // Customer / Vendor
  { path: "/customer-vendor/customers", element: <Customers /> },
  { path: "/customer-vendor/suppliers", element: <Suppliers /> },

  // Transactions / Invoice
  { path: "/transactions", element: <Transactions /> },
  { path: "/transactions/purchase-invoice", element: <PurchaseInvoice /> },
  { path: "/transactions/sales-invoice", element: <SalesInvoice /> },
  { path: "/transactions/sales-invoice/:id/view", element: <InvoiceView /> },
  { path: "/transactions/order-panel", element: <OrderPanel /> },

  // Product & Warehouses
  { path: "/product/inventory", element: <ProductInventory /> },

  // Production
  { path: "/production/mills", element: <Production /> },
  { path: "/production/seed-entry", element: <Production /> },
  { path: "/production/dispatch", element: <Production /> },

  // Reporting
  { path: "/reports/display", element: <DisplayReports /> },
  { path: "/reports/daily", element: <Reports /> },
  { path: "/reports/monthly", element: <Reports /> },

  // Setting
  { path: "/settings", element: <SettingPage /> },
  { path: "/settings/invoice-designer", element: <InvoiceDesigner /> },
];

export default PrivateRoutes;
