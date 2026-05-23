import { useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";

import { UploadCloud } from "lucide-react";

import { useUploadCsv } from "../hooks/useUploadCsv";

const Upload = () => {

  const [selectedFile, setSelectedFile] =
    useState(null);

  const {
    upload,
    loading,
    analytics,
  } = useUploadCsv();

  const handleFileChange = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);

    await upload(file);

  };

  // SAFE FALLBACKS

  const features =
    analytics?.data?.features || {};

  const analysis =
    analytics?.data?.analysis || {};

  const recommendations =
    analytics?.data?.recommendations || [];

  return (

    <DashboardLayout>

      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}

        <div>

          <h1 className="text-5xl font-bold mb-4">
            Upload Typing History
          </h1>

          <p className="text-zinc-500 text-lg">
            Upload MonkeyType CSV for
            AI-powered typing analysis.
          </p>

        </div>

        {/* Upload Box */}

        <label className="border-2 border-dashed border-zinc-800 hover:border-zinc-700 transition rounded-[2rem] bg-zinc-950 p-24 flex flex-col items-center justify-center text-center cursor-pointer">

          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="w-24 h-24 rounded-[2rem] bg-zinc-900 flex items-center justify-center mb-8">

            <UploadCloud size={42} />

          </div>

          <h2 className="text-4xl font-bold mb-4">
            Upload CSV File
          </h2>

          <p className="text-zinc-500 text-lg max-w-xl">
            Drag and drop your MonkeyType
            typing history or click to browse.
          </p>

        </label>

        {/* Selected File */}

        {selectedFile && (

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">

            <h2 className="text-xl font-semibold mb-2">
              Selected File
            </h2>

            <p className="text-zinc-400">
              {selectedFile.name}
            </p>

          </div>

        )}

        {/* Loading */}

        {loading && (

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

            <div className="flex items-center gap-5">

              <div className="w-10 h-10 border-4 border-zinc-700 border-t-white rounded-full animate-spin"></div>

              <div>

                <h2 className="text-2xl font-semibold">
                  AI Processing
                </h2>

                <p className="text-zinc-500">
                  Generating analytics...
                </p>

              </div>

            </div>

          </div>

        )}

        {/* Analytics */}

        {analytics && analytics.data && (

          <div className="space-y-8">

            {/* Metrics */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">

                <p className="text-zinc-500 mb-2">
                  Average WPM
                </p>

                <h1 className="text-5xl font-bold">

                  {
                    features?.avg_wpm
                      ? Number(
                          features.avg_wpm
                        ).toFixed(2)
                      : "N/A"
                  }

                </h1>

              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">

                <p className="text-zinc-500 mb-2">
                  Max WPM
                </p>

                <h1 className="text-5xl font-bold">

                  {
                    features?.max_wpm
                      ? Number(
                          features.max_wpm
                        ).toFixed(2)
                      : "N/A"
                  }

                </h1>

              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">

                <p className="text-zinc-500 mb-2">
                  Accuracy
                </p>

                <h1 className="text-5xl font-bold">

                  {
                    features?.avg_accuracy
                      ? Number(
                          features.avg_accuracy
                        ).toFixed(2)
                      : "N/A"
                  }%

                </h1>

              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">

                <p className="text-zinc-500 mb-2">
                  Consistency
                </p>

                <h1 className="text-5xl font-bold">

                  {
                    features?.avg_consistency
                      ? Number(
                          features.avg_consistency
                        ).toFixed(2)
                      : "N/A"
                  }%

                </h1>

              </div>

            </div>

            {/* Analysis */}

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

              <h2 className="text-3xl font-bold mb-6">
                Typing Analysis
              </h2>

              <div className="space-y-4">

                <div>

                  <p className="text-zinc-500">
                    Speed Loss
                  </p>

                  <h3 className="text-2xl font-semibold">

                    {
                      analysis?.speed_loss ??
                      "N/A"
                    }

                  </h3>

                </div>

                <div>

                  <p className="text-zinc-500">
                    Accuracy Status
                  </p>

                  <h3 className="text-2xl font-semibold">

                    {
                      analysis?.current_accuracy >= 95 ? "Good" :
                      analysis?.current_accuracy < 95 ? "Needs Improvement" :
                      "N/A"
                    }

                  </h3>

                </div>

                <div>

                  <p className="text-zinc-500">
                    Consistency Status
                  </p>

                  <h3 className="text-2xl font-semibold">

                    {
                      analysis?.current_consistency >= 80 ? "Good" :
                      analysis?.current_consistency < 80 ? "Needs Improvement" :
                      "N/A"
                    }

                  </h3>

                </div>

              </div>

            </div>

            {/* Recommendations */}

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

              <h2 className="text-3xl font-bold mb-6">
                AI Recommendations
              </h2>

              <div className="space-y-4">

                {
                  recommendations.length > 0 ? (

                    recommendations.map(
                      (item, index) => (

                        <div
                          key={index}
                          className="bg-zinc-900 rounded-2xl p-5"
                        >

                          <p className="text-zinc-300">
                            {typeof item === "string" ? item : item.message}
                          </p>

                        </div>

                      )
                    )

                  ) : (

                    <div className="bg-zinc-900 rounded-2xl p-5">

                      <p className="text-zinc-500">
                        No recommendations available
                      </p>

                    </div>

                  )
                }

              </div>

            </div>

          </div>

        )}

      </div>

    </DashboardLayout>

  );
};

export default Upload;