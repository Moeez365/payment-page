import React, { useState } from "react";

const App = () => {
  const [slected, setSlected] = useState("option1");
  const [paymentSlected, setPaymentSlected] = useState("monthly");

  return (
    <>
      <div className="m-7 flex">
        <div className="bg-yellow-9d00 p-5 grow shrink">
          <div className="flex flex-col gap-2">
            <img src="/logo.png" alt="" className="w-40" />
            <h2 className="text-3xl font-semibold">Upgrade to Plus</h2>
            <p className="text-(--secondry-color)">
              Upgrade today and take your AI-powered productivity to the next
              level.
            </p>
          </div>
          <div className="flex flex-col mt-6 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="text-(--secondry-color) font-bold">
                Billed to
              </label>
              <input
                placeholder="Enter first & last name"
                className="outline-none border border-(--secondry-color) p-2 rounded-xl focus:border-(--primary-color)"
              />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-(--secondry-color) font-bold">
                Payment Details
              </p>
              <div className="flex gap-2">
                {[
                  {
                    img: "/option1.png",
                    option: "option1",
                    text: "Credit Card",
                  },
                  { img: "/option2.png", option: "option2", text: "Bank" },
                ].map((option, key) => (
                  <label
                    htmlFor={option.option}
                    className={`w-10 grow shrink border rounded-2xl ${option.option == slected ? "border-(--primary-color)" : "border-(--secondry-color)"} `}
                    key={key}
                  >
                    <div className="m-3 flex flex-col justify-center gap-1">
                      <img src={option.img} alt="" className="w-8" />
                      <p>{option.text}</p>
                    </div>
                    <input
                      id={option.option}
                      type="radio"
                      onChange={() => setSlected(option.option)}
                      checked={option.option == slected}
                      className="hidden"
                    />
                  </label>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="text-(--secondry-color) font-bold">
                Email Address
              </label>
              <input
                placeholder="Enter email address"
                className="outline-none border border-(--secondry-color) p-2 rounded-xl focus:border-(--primary-color)"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex flex-col gap-2  grow shrink">
                <label htmlFor="">Country</label>
                <select className="grow shrink outline-none border border-(--secondry-color) p-2 rounded-xl focus:border-(--primary-color)">
                  <option value="">Select Country</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="Turkey">Turkey</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="United Arab Emirates">
                    United Arab Emirates
                  </option>
                  <option value="Indonesia">Indonesia</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 grow shrink">
                <label htmlFor="">Postal Code</label>
                <input
                  type="text"
                  className="grow shrink outline-none border border-(--secondry-color) p-2 rounded-xl focus:border-(--primary-color)"
                  placeholder="00270"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="border border-(--secondry-color) bg-white p-2 px-7 rounded-xl">
                Cancel
              </button>
              <button className="border border-(--secondry-color) bg-(--primary-color) p-2 rounded-xl text-white grow shrink">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="w-1/3 bg-[#f0f4f7] rounded-2xl px-5 py-8">
          <h2 className="text-xl mb-3 font-semibold">Starter Plan</h2>
          <div className="flex flex-col gap-2">
            {[
              {
                name: "monthly",
                paymentType: "Pay monthly",
                disc: "pay 24$ per months",
              },
              {
                name: "yearly",
                paymentType: "Pay yearly",
                disc: "pay 17$ per months",
              },
            ].map((item, index) => (
              <label
                key={index}
                className={`w-full flex gap-5 min-h-20 rounded-2xl p-4 ${paymentSlected == item.name ? "bg-[#d9d5f2] border border-(--primary-color)" : "bg-white border border-white"}`}
                
              >
                <input type="radio" onChange={() => setPaymentSlected(item.name)} checked={item.name == paymentSlected} className="accent-(--primary-color)"/>
                <div className="">
                  <p>{item.paymentType}</p>
                  <p>{item.disc}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="flex mt-4 font-semibold justify-between">
            <p>Total</p>
            <p>$24/Month</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
