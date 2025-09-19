import AccountSettings from "./components/AccountSettings"
import CreateAccount from "./components/CreateAccount"
import HomePage from "./components/HomePage"
import Signin from "./components/Signin"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

function App() {


  return (
    <>
      <BrowserRouter>
        {/* Navigation */}
        <nav>
          <Link to="/homePage" >Home</Link> |{" "}
          <Link to="/signin">Signin</Link> |{" "}
          <Link to="/createAccount">CreateAccount</Link> |{" "}
          <Link to="accountSetting">accountSetting</Link> |{" "}
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/homePage" element={<HomePage />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/createAccount" element={<CreateAccount />} />
          <Route path="/accountSetting" element={<AccountSettings />} />
        </Routes>
      </BrowserRouter>
      {/* <AccountSettings /> */}
      {/* <HomePage /> */}
      {/* <Signin /> */}
      {/* <CreateAccount /> */}

    </>
  )
}

export default App
