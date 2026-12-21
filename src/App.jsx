// React & Libraries
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Context & Hooks
import { CounterContext } from "./CounterContext";
import { Page } from "./page";
import { ChampFocus } from "./ChampFocus";
import { CompteurSilencieux } from "./CompteurSilencieux";
import { Compteur } from "./testReducer";
import Compteur1 from "./Compteur1";

// Forms
import { SimpleForm } from "./simpleForm";
import { ComplexForm } from "./complexForm";

// API
import StudentListFetch from "./api/studentFetchList";
import StudentListAxios from "./api/studentListAxios";
import { StudentList } from "./api/studentListQuery";

// Router Components
import Accueil from "./components/Accueil";
import Apropos from "./components/Apropos";
import Contact from "./components/Contact";
import Inscription from "./components/Inscription";
import Navbar from "./components/Navbar";
import Profil from "./components/Profil";
import NotFound from "./components/NotFound";

const queryClient = new QueryClient();

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <QueryClientProvider client={queryClient}>
      <CounterContext.Provider value={{ count, setCount }}>
        {/* Context & Hooks Demos */}
        {/* <Page /> */}
        {/* <ChampFocus /> */}
        {/* <CompteurSilencieux /> */}
        {/* <Compteur /> */}
        {/* <Compteur1 /> */}

        {/* Forms Demos */}
        {/* <SimpleForm /> */}
        {/* <ComplexForm /> */}

        {/* API Demos */}
        {/* <StudentListFetch /> */}
        {/* <StudentListAxios /> */}
        {/* <StudentList /> */}

        {/* React Router */}
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/apropos" element={<Apropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/inscription" element={<Inscription />} />
            <Route path="/profil/:id" element={<Profil />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </CounterContext.Provider>
    </QueryClientProvider>
  );
}
