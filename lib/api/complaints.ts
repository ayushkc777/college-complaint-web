import axios from "./axios";
import { API } from "./endpoints";
import { getApiErrorMessage } from "./error";

export const createComplaint = async (formData: FormData) => {
  try {
    const response = await axios.post(API.COMPLAINTS, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Complaint submission failed"));
  }
};

export const getComplaints = async () => {
  try {
    const response = await axios.get(API.COMPLAINTS);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Failed to load complaints"));
  }
};

export const getComplaintById = async (id: string) => {
  try {
    const response = await axios.get(`${API.COMPLAINTS}/${id}`);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Failed to load complaint"));
  }
};
