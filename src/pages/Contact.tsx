import { useState } from "react";
import type { SubmitEvent } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [mailError, setMailError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let hasError = false;
    if (name === "") {
      setNameError("お名前は必須です。");
      hasError = true;
    } else if (name.length > 30) {
      setNameError("お名前は30文字以内で入力してください。");
      hasError = true;
    } else {
      setNameError("");
    }
    if (mail === "") {
      setMailError("メールアドレスは必須です。");
      hasError = true;
    } else if (!/.+@.+\..+/.test(mail)) {
      setMailError("メールアドレスの形式が正しくありません。");
      hasError = true;
    } else {
      setMailError("");
    }
    if (message === "") {
      setMessageError("本文は必須です。");
      hasError = true;
    } else if (message.length > 500) {
      setMessageError("本文は500文字以内で入力してください。");
      hasError = true;
    } else {
      setMessageError("");
    }
    if (hasError) {
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(
        "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/contacts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email: mail, message }),
        },
      );
      if (!res.ok) throw new Error("エラー");
      alert("送信しました");
      setName("");
      setMail("");
      setMessage("");
    } catch {
      alert("送信に失敗しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = () => {
    setName("");
    setMail("");
    setMessage("");
    setNameError("");
    setMailError("");
    setMessageError("");
  };

  return (
    <div className="max-w-200 mx-auto py-7">
      <h1 className="text-xl font-bold mb-10">問い合わせフォーム</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex w-full mb-6 items-center">
          <label className="w-60 shrink-0" htmlFor="name">
            お名前
          </label>
          <div className="w-full">
            <input
              className="w-full border rounded-md border-gray-400 p-4"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
            />
            <p className="text-red-600 text-sm">{nameError}</p>
          </div>
        </div>
        <div className="flex w-full mb-6 items-center">
          <label className="w-60 shrink-0" htmlFor="mail">
            メールアドレス
          </label>
          <div className="w-full">
            <input
              className="w-full border rounded-md border-gray-400 p-4"
              type="email"
              id="mail"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              disabled={isSubmitting}
            />
            <p className="text-red-600 text-sm">{mailError}</p>
          </div>
        </div>
        <div className="flex w-full mb-6 items-center">
          <label className="w-60 shrink-0" htmlFor="message">
            本文
          </label>
          <div className="w-full">
            <textarea
              className="w-full border rounded-md border-gray-400 p-4"
              id="message"
              rows={8}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
            ></textarea>
            <p className="text-red-600 text-sm">{messageError}</p>
          </div>
        </div>
        <div className="flex w-full justify-center mt-10 font-bold">
          <button
            className="text-white bg-gray-800 rounded-2xl mr-2 py-2 px-4"
            type="submit"
            disabled={isSubmitting}
          >
            送信
          </button>
          <button
            className="bg-gray-200 rounded-2xl py-2 px-4"
            type="button"
            disabled={isSubmitting}
            onClick={handleClear}
          >
            クリア
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
