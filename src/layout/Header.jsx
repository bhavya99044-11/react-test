import React, { useEffect, useRef, useState } from "react";
import UkFlag from "../assets/images/uk-flag.png";
import profileImage from "../assets/images/profile-img.png";
import { IconComponent, Input, Select } from "@/components/common";
import Skeleton from "react-loading-skeleton";
import { api } from "../utils/api";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { remove } from "@/features/tokenSlice";
import { AUTH_SESSION_KEY, DARK_MODE_KEY } from "@/utils/constants";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [languages, setLanguages] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem(DARK_MODE_KEY) === "true",
  );

  const fetchLanguages = async () => {
    try {
      const response = await api.get("/languages");
      const data = response.data.filter((item) => {
        return (item.image = UkFlag);
      });
      setSelectedLanguage(data[0]);
      setLanguages(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLanguages();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem(DARK_MODE_KEY, String(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    const closeMenuOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", closeMenuOutside);
    return () => document.removeEventListener("mousedown", closeMenuOutside);
  }, []);

  const changeLanguage = (selectedOption) => {
    setSelectedLanguage(selectedOption);
  };

  const onLogout = () => {
    dispatch(remove());
    setIsMenuOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="sticky top-0 z-30 flex bg-white justify-between w-full dark:bg-slate-950 dark:border-b dark:border-slate-800 [--base-color:#e5e7eb] [--highlight-color:#f3f4f6] dark:[--base-color:#1f2937] dark:[--highlight-color:#334155]">
      <div className="ml-[78px] my-4">
        {loading ? (
          <Skeleton width={388} height={30} />
        ) : (
          <Input
            divClassName="h-[38px] !bg-[#F5F6FA] !border-[var(--orderlist-border-color)] !rounded-[19px] dark:!bg-slate-900 dark:!border-slate-700"
            placeholder="Search"
            startIcon="search"
            className="w-[388px]"
            inputClassName="dark:text-slate-100"
          />
        )}
      </div>
      <div className="mr-[31px] flex items-center py-[13px]">
        {loading ? (
          <Skeleton width={30} height={30} />
        ) : (
          <button
            type="button"
            title="Dark Mode"
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-pressed={isDarkMode}
            className="mr-4 flex items-center cursor-pointer"
          >
            <div
              className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                isDarkMode ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                  isDarkMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </div>
          </button>
        )}

        {loading ? (
          <Skeleton width={30} height={30} />
        ) : (
          <div className="relative flex cursor-pointer items-center justify-center">
            <IconComponent
              icon="bell"
              className="h-5 w-5 dark:invert dark:brightness-90"
            />
            <div className="absolute flex items-center justify-center h-[18px] -top-[8px] -right-[4px] w-[18px] rounded-full bg-[#F93C659C]">
              <span className="h-[14px] w-[14px] rounded-full text-sm flex items-center justify-center text-white bg-pink-500">
                <span className="p-[1px]">6</span>
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center ml-[26px] justify-center">
          {/* <div>
            {loading ? (
              <Skeleton width={100} height={30} />
            ) : (
              <Select
                onChange={changeLanguage}
                options={languages}
                className={""}
                value={selectedLanguage}
              />
            )}
          </div> */}
        </div>
        {loading ? (
          <Skeleton width={150} className="ml-6" height={30} />
        ) : (
          <div className="relative ml-[26.92px]" ref={menuRef}>
            <button
              type="button"
              className="flex items-center jstify-center cursor-pointer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <img
                className="h-[44px] w-[44px]"
                src={profileImage}
                alt="Profile"
              />
              <div className="ml-5 flex flex-col text-left">
                <span className="text-[color:var(--color-text-body)] font-bold text-sm dark:text-slate-100">
                  Moni Roy
                </span>
                <span className="text-[color:var(--color-text-muted)] mt-[3px] text-xs font-semibold dark:text-slate-400">
                  Admin
                </span>
              </div>
              <div className="ml-[26px]">
                <IconComponent
                  icon="circle-down"
                  className="h-[18px] w-[18px] dark:invert dark:brightness-90"
                />
              </div>
            </button>

            <div
              className={`${isMenuOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-1"} absolute right-0 mt-2 min-w-[220px] rounded-lg border border-[var(--color-border-subtle)] bg-white p-2 shadow-md transition-all duration-150 dark:bg-slate-900 dark:border-slate-700`}
            >
              <div
                type="button"
                onClick={onLogout}
                className="mt-1 w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
              >
                Logout
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
