// src/services/api.js
import axios from "axios";

const BASE_URL = "http://localhost:9092"; // Backend port

// ---------- AUTH ----------
export const registerUser = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/register`, userData);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

export const loginUser = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/login`, userData);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

// ---------- TEST BOOKING ----------
export const bookTest = async (testData) => {
  try {
    const res = await axios.post(`${BASE_URL}/api/tests/book`, testData);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

// ---------- REPORTS ----------
export const getMyReports = async (userId) => {
  try {
    const res = await axios.get(`${BASE_URL}/api/reports/user/${userId}`);
    return res.data;
  } catch (err) {
    return [];
  }
};

export const uploadReport = async (file, details) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("testName", details.testName);
    formData.append("patientName", details.patientName);
    formData.append("gender", details.gender);
    formData.append("age", details.age);
    formData.append("bloodGroup", details.bloodGroup);
    formData.append("bookingDate", details.bookingDate);

    const res = await axios.post(`${BASE_URL}/api/reports/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return { success: true, message: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

export const downloadReport = async (fileName) => {
  try {
    const res = await axios.get(`${BASE_URL}/api/reports/download/${fileName}`, {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
  } catch (err) {
    console.error("Download failed:", err);
  }
};

// ---------- NOTIFICATIONS ----------
export const sendNotification = async (message) => {
  try {
    const res = await axios.post(`${BASE_URL}/api/notifications`, { message });
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, message: err.response?.data || err.message };
  }
};

export const getNotifications = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/api/notifications`);
    return res.data;
  } catch (err) {
    return [];
  }
};
