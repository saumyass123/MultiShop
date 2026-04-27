import React, { useState } from "react";

const Description = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="max-w-5xl mx-auto mt-10 py-10">

      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab("description")}
          className={`px-6 py-3 ${
            activeTab === "description"
              ? "border border-b-0 bg-gray-100"
              : ""
          }`}
        >
          Description
        </button>

        <button
          onClick={() => setActiveTab("information")}
          className={`px-6 py-3 ${
            activeTab === "information"
              ? "border border-b-0 bg-gray-100"
              : ""
          }`}
        >
          Information
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-6 py-3 ${
            activeTab === "reviews"
              ? "border border-b-0 bg-gray-100"
              : ""
          }`}
        >
          Reviews (0)
        </button>
      </div>

      {/* Content */}
      <div className="border p-6 bg-white">

        {activeTab === "description" && (
          <>
            <h2 className="text-2xl font-semibold mb-4">
              Product Description
            </h2>

            <p className="text-gray-600 mb-4">
              Eos no lorem eirmod diam diam, eos elitr et gubergren diam sea.
              Consetetur vero aliquyam invidunt duo dolores et duo sit.
            </p>

            <p className="text-gray-600">
              Dolore magna est eirmod sanctus dolor, amet diam et eirmod et
              ipsum. Amet dolore tempor consetetur sed lorem dolor sit lorem
              tempor.
            </p>
          </>
        )}

        {activeTab === "information" && (
  <div>
    <h2 className="text-2xl font-semibold mb-4">
      Additional Information
    </h2>

    <p className="text-gray-600 mb-6">
      Eos no lorem eirmod diam diam, eos elitr et gubergren diam sea.
      Consetetur vero aliquyam invidunt duo dolores et duo sit.
      Vero diam ea vero et dolore rebum.
    </p>

    {/* TWO COLUMN INFO */}
    <div className="grid md:grid-cols-2 gap-8">

      {/* LEFT SIDE */}
      <div className="space-y-4">
        <p className="border-b pb-2">
          Sit erat duo lorem duo ea consetetur, et eirmod takimata.
        </p>

        <p className="border-b pb-2">
          Amet kasd gubergren sit sanctus et lorem eos sadipscing at.
        </p>

        <p className="border-b pb-2">
          Duo amet accusam eirmod nonumy stet et et stet eirmod.
        </p>

        <p className="border-b pb-2">
          Takimata ea clita labore amet ipsum erat justo voluptua.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="space-y-4">
        <p className="border-b pb-2">
          Sit erat duo lorem duo ea consetetur, et eirmod takimata.
        </p>

        <p className="border-b pb-2">
          Amet kasd gubergren sit sanctus et lorem eos sadipscing at.
        </p>

        <p className="border-b pb-2">
          Duo amet accusam eirmod nonumy stet et et stet eirmod.
        </p>

        <p className="border-b pb-2">
          Takimata ea clita labore amet ipsum erat justo voluptua.
        </p>
      </div>

    </div>
  </div>
)}

        {activeTab === "reviews" && (
          <div>
            <h2 className="text-xl font-semibold">Reviews</h2>
            <p className="text-gray-600 mt-2">
              No reviews yet.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Description;