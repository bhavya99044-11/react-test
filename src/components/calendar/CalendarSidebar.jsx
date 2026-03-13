import { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import EventCard from "./EventCard";

const DEFAULT_VISIBLE_EVENTS = 4;

export default function CalendarSidebar({ events, onCreateEvent, loading = false }) {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const closeTimerRef = useRef(null);
  const [formValues, setFormValues] = useState({
    title: "",
    date: "",
    endDate: "",
    time: "",
    address: "",
    city: "",
    color: "#A78BFA",
  });
  const [formErrors, setFormErrors] = useState({});

  const visibleEvents = showAll ? events : events.slice(0, DEFAULT_VISIBLE_EVENTS);
  const hasMoreEvents = events.length > DEFAULT_VISIBLE_EVENTS;

  useEffect(() => {
    if (!hasMoreEvents && showAll) {
      setShowAll(false);
    }
  }, [hasMoreEvents, showAll]);

  useEffect(() => () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
  }, []);

  const colorOptions = [
    { label: "Violet", color: "#A78BFA", bgLight: "#EDE9FE" },
    { label: "Pink", color: "#EC4899", bgLight: "#FCE7F3" },
    { label: "Orange", color: "#F97316", bgLight: "#FFEDD5" },
    { label: "Blue", color: "#3B82F6", bgLight: "#DBEAFE" },
  ];

  const handleSeeMore = () => {
    if (events.length <= DEFAULT_VISIBLE_EVENTS) return;
    setShowAll((prev) => !prev);
  };

  const handleAddEvent = async () => {
    setFormErrors({});
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsModalClosing(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (!isModalOpen || isModalClosing) return;
    setIsModalClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setIsModalOpen(false);
      setIsModalClosing(false);
      setFormErrors({});
      closeTimerRef.current = null;
    }, 180);
  };

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const formatEventTime = (startDate, endDate, time) => {
    if (!startDate || !time) return "";
    const dateTime = new Date(`${startDate}T${time}`);
    const dateLabel = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(dateTime);
    const timeLabel = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(dateTime);

    if (endDate && endDate !== startDate) {
      const endLabel = new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(`${endDate}T${time}`));
      return `${dateLabel} - ${endLabel} at ${timeLabel}`;
    }

    return `${dateLabel} at ${timeLabel}`;
  };

  const validateForm = (values) => {
    const errors = {};
    if (!values.title.trim()) errors.title = "Title is required.";
    if (!values.date) errors.date = "Start date is required.";
    if (!values.time) errors.time = "Time is required.";
    if (!values.address.trim()) errors.address = "Address is required.";
    if (!values.city.trim()) errors.city = "City is required.";
    if (values.endDate && values.date && values.endDate < values.date) {
      errors.endDate = "End date must be after start date.";
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm(formValues);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const selectedColor =
      colorOptions.find((option) => option.color === formValues.color) ||
      colorOptions[0];
    const timeLabel = formatEventTime(
      formValues.date,
      formValues.endDate,
      formValues.time,
    );

    const payload = {
      id: Date.now(),
      title: formValues.title.trim(),
      date: formValues.date,
      endDate: formValues.endDate || formValues.date,
      time: timeLabel,
      address: formValues.address.trim(),
      city: formValues.city.trim(),
      color: selectedColor.color,
      bgLight: selectedColor.bgLight,
      attendees: [],
      extraCount: 0,
    };

    await onCreateEvent?.(payload);
    setFormValues({
      title: "",
      date: "",
      endDate: "",
      time: "",
      address: "",
      city: "",
      color: colorOptions[0].color,
    });
    handleCloseModal();
  };

  return (
    <div className="bg-white border-[0.3px] h-[calc(100vh-18vh)] no-scrollbar overflow-auto text-[#202224] flex flex-col border-[#B9B9B9] rounded-2xl dark:bg-slate-900 dark:text-slate-100 dark:border-slate-700 [--base-color:#e5e7eb] [--highlight-color:#f3f4f6] dark:[--base-color:#1f2937] dark:[--highlight-color:#334155]">
      {loading ? (
        <div className="mx-6 mt-6">
          <Skeleton width={238} height={43} borderRadius={12} />
        </div>
      ) : (
        <button
          onClick={handleAddEvent}
          className="w-[238px] items-center justify-center flex bg-[#4880FF]/90 mx-6 mt-6 hover:opacity-80 cursor-pointer transition-colors font-bold text-white text-[13.5px] py-3 rounded-lg"
        >
          + Add New Event
        </button>
      )}
      <div className="mt-6 px-6">
        {loading ? (
          <Skeleton width={136} height={25} />
        ) : (
          <p className="text-[18px] pb-[15px] border-b-[0.6px] border-[#B9B9B9]/50 font-bold dark:border-slate-700">
            You are going to
          </p>
        )}
      </div>
      {loading ? (
        <div className="pt-6 space-y-6 divide-y divide-[#E0E0E0]/50">
          {Array.from({ length: DEFAULT_VISIBLE_EVENTS }).map((_, index) => (
            <div key={`event-skeleton-${index}`} className="flex gap-3 px-6 pb-5">
              <Skeleton circle width={38} height={38} />
              <div className="flex-1 space-y-2">
                <Skeleton height={14} width={122} />
                <Skeleton height={12} width="60%" />
                <Skeleton height={12} width="50%" />
                <Skeleton height={12} width="40%" />
                <div className="flex flex-row gap-2">
                      <Skeleton circle width={24} height={24} />
                      <Skeleton circle width={24} height={24} />
                      <Skeleton circle width={24} height={24} />
                      <Skeleton circle width={24} height={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-[#E0E0E0]/50 dark:divide-slate-800">
          {visibleEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
      {!loading && events.length === 0 ? (
        <p className="px-6 py-6 text-sm font-semibold text-[#202224]/60 dark:text-slate-400">
          No events yet. Click "Add New Event" to get started.
        </p>
      ) : null}
      {!loading && hasMoreEvents ? (
        <button
          onClick={handleSeeMore}
          className="w-[126px] cursor-pointer mt-4 mx-auto mb-[27px] bg-[#E2EAF8]/70 rounded-xl py-2 text-[12.5px] font-bold hover:bg-gray-50 transition-colors dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          {showAll ? "See Less" : "See More"}
        </button>
      ) : null}

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className={`absolute inset-0 bg-black/40 ${
              isModalClosing ? "backdrop-animate-out" : "backdrop-animate-in"
            }`}
            onClick={handleCloseModal}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className={`relative z-10 w-[92%] max-w-[520px] rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:text-slate-100 ${
              isModalClosing ? "popup-animate-out" : "popup-animate"
            }`}
          >
            <h3 className="text-lg font-bold text-[#202224] dark:text-slate-100">
              Add New Event
            </h3>
            <p className="mt-2 text-sm text-[#6B7280] dark:text-slate-400">
              Fill the event details below.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                  Title
                </label>
                <input
                  type="text"
                  value={formValues.title}
                  onChange={updateField("title")}
                  className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  placeholder="Event title"
                />
                {formErrors.title ? (
                  <p className="mt-1 text-xs text-red-500">{formErrors.title}</p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={formValues.date}
                    onChange={updateField("date")}
                    className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  />
                  {formErrors.date ? (
                    <p className="mt-1 text-xs text-red-500">{formErrors.date}</p>
                  ) : null}
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={formValues.endDate}
                    onChange={updateField("endDate")}
                    className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  />
                  {formErrors.endDate ? (
                    <p className="mt-1 text-xs text-red-500">{formErrors.endDate}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                    Time
                  </label>
                  <input
                    type="time"
                    value={formValues.time}
                    onChange={updateField("time")}
                    className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  />
                  {formErrors.time ? (
                    <p className="mt-1 text-xs text-red-500">{formErrors.time}</p>
                  ) : null}
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                    Color
                  </label>
                  <select
                    value={formValues.color}
                    onChange={updateField("color")}
                    className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  >
                    {colorOptions.map((option) => (
                      <option key={option.color} value={option.color}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                  Address
                </label>
                <input
                  type="text"
                  value={formValues.address}
                  onChange={updateField("address")}
                  className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  placeholder="Street address"
                />
                {formErrors.address ? (
                  <p className="mt-1 text-xs text-red-500">{formErrors.address}</p>
                ) : null}
              </div>

              <div>
                <label className="text-sm font-semibold text-[#202224] dark:text-slate-200">
                  City
                </label>
                <input
                  type="text"
                  value={formValues.city}
                  onChange={updateField("city")}
                  className="mt-2 w-full h-10 rounded-lg border border-[#E5E7EB] px-3 text-sm bg-[#FAFBFD] dark:bg-slate-800 dark:border-slate-700"
                  placeholder="City"
                />
                {formErrors.city ? (
                  <p className="mt-1 text-xs text-red-500">{formErrors.city}</p>
                ) : null}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="bg-[#F3F4F6] cursor-pointer text-[#202224] px-5 py-2 rounded-md dark:bg-slate-800 dark:text-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2563EB] text-white cursor-pointer px-5 py-2 rounded-md"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
