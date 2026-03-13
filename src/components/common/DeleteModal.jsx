import React from "react";
import classNames from "classnames";
import Button from "./Button";

const DeleteModal = ({
  open,
  title = "Delete Item",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onClose,
  loading = false,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={classNames(
          "popup-animate relative z-10 w-[92%] max-w-[420px] rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:border dark:border-slate-700",
        )}
      >
        <h3 className="text-lg font-bold text-[color:var(--orderlist-text-color)] dark:text-slate-100">
          {title}
        </h3>
        <p className="mt-2 text-sm text-[color:var(--color-text-secondary)] dark:text-slate-400">
          {message}
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            text={cancelText}
            type="button"
            onClick={onClose}
            className="bg-[#F3F4F6] text-[color:var(--orderlist-text-color)] px-5 py-2 dark:bg-slate-800 dark:text-slate-100"
            useColorClasses={false}
          />
          <Button
            text={confirmText}
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="bg-[#EF4444] text-white px-5 py-2 dark:bg-red-500"
            useColorClasses={false}
          />
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;


