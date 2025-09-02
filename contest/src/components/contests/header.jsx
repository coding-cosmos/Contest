import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Sun, Moon } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import AuthenticationButton from "./authentication-buttons";

function Header() {
  const { user } = useAuth0();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  console.log(user);
  return (
    <>
      <div className="flex justify-between items-center mb-4 border border-gray-900 p-2 rounded-lg  dark:border-gray-100">
        <h1 className="text-2xl font-bold self-start">Contests</h1>
        <div className="flex gap-4 items-center self-end">
          <Button
            variant="ghost"
            className="border border-gray-900 dark:border-gray-100"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
          <AuthenticationButton />
        </div>
      </div>
    </>
  );
}

export { Header };
