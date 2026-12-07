import { useState } from "react";
import SideBar from "./components/layout/SideBar";
import DashboardHeader from "./components/layout/NovBar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductsList from "./components/ProductComponents/ProductsList";
import AddCategory from "./components/ProductComponents/AddCategory";
import CategoriesList from "./components/ProductComponents/CategoriesList";
import AddProduct from "./components/ProductComponents/AddProduct";
import BankLayout from "./pages/BankLayout";
import WareHouseLayout from "./pages/WarehouseLayout";
import AddWarhouses from "./components/warehouseComponents/AddWarhouses";
import WarehouseTransfersList from "./components/warehouseComponents/WarhouseTransferList";
import AddTransfer from "./components/warehouseComponents/AddTransfer";
import Warehouses from "./components/warehouseComponents/Warhouses";
import AddBank from "./components/bankComponents/AddBank";
import AddBankCategory from "./components/bankComponents/addBankCategory";
import AddCurrency from "./components/bankComponents/AddCurrency";
import AddExchangeRate from "./components/bankComponents/AddExchangeRate";
import BankTransfer from "./components/bankComponents/BankTransfer";
import Transactions from "./components/bankComponents/Transactions";
import BankAccounts from "./components/bankComponents/BankAccounts";
import BankList from "./components/bankComponents/BankList";
import BankCategories from "./components/bankComponents/BankCategories";
import CurrenciesList from "./components/bankComponents/CurrenciesList";
import ExchangeRatesList from "./components/bankComponents/ExchangeRatesList";
import EmployeementLayout from "./pages/EmployeementLayout";
import AddEmployee from "./components/employeementComponents/AddEmployee";
import Employees from "./components/employeementComponents/Employees";


function App() {
  return (
    <>
      <main className="flex min-h-screen" dir="rtl">
        <SideBar />
        <div className="min-w-0 flex-1 h-screen overflow-y-auto glass-scrollbar">
          {" "}
          <DashboardHeader />
          <main className="">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />}>
                <Route index element={<AddProduct />} />
                <Route path="list" element={<ProductsList />} />
                <Route path="add-category" element={<AddCategory />} />
                <Route path="categories" element={<CategoriesList />} />
              </Route>
              <Route path="/MedicineWarehouse" element={<WareHouseLayout />} >
              <Route index element={<AddWarhouses />} />
              <Route path="addTransfer" element={<AddTransfer />} />
              <Route path="warhouses" element={<Warehouses/>}/>
              <Route path="WarehouseTransfersList" element={<WarehouseTransfersList />} />
              </Route>
              <Route path="/MedicineBank" element={<BankLayout />} >
                <Route index element={<AddBank/>}/>
                <Route path="addBankCategory" element={<AddBankCategory/>}/>
                <Route path="addCurrency" element={<AddCurrency/>}/>
                <Route path="exchangeRate" element={<AddExchangeRate/>}/>
                <Route path="bankTransfer" element={<BankTransfer/>}/>
                <Route path="transactions" element={<Transactions/>}/>
                <Route path="bankAccounts" element={<BankAccounts/>}/>
                <Route path="bankList" element={<BankList/>}/>
                <Route path="bankCategories" element={<BankCategories/>}/>
                <Route path="currenciesList" element={<CurrenciesList/>}/>
                <Route path="exchangeRatesList" element={<ExchangeRatesList/>}/>
              </Route>
              <Route path="/Employeement" element={<EmployeementLayout />} >
              <Route index element={<AddEmployee />} />
              <Route path="EmployeeList" element={<Employees />} />
              </Route>
            </Routes>
          </main>
        </div>
      </main>
    </>
  );
}

export default App;
