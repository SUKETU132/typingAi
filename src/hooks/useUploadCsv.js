import { useState } from "react";

import { toast } from "sonner";

import { uploadCsv } from "../services/typingService";

export const useUploadCsv = () => {
  const [loading, setLoading] = useState(false);

  const [analytics, setAnalytics] =
    useState(null);

  const upload = async (file) => {
    try {
      setLoading(true);

      toast.loading(
        "Analyzing typing performance..."
      );

      const response =
        await uploadCsv(file);

      setAnalytics(response);

      toast.dismiss();

      toast.success(
        "Typing analytics generated"
      );

      return response;

    } catch (error) {

      toast.dismiss();

      toast.error("Upload failed");

      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  return {
    upload,
    loading,
    analytics,
  };
};