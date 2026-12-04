import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

// 1. Async Thunk: Fetch paginated, filtered, sorted employees
export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { filters } = getState().employees;

      
      const params = {
        page: filters.page,
        limit: filters.limit,
        sort_by: filters.sort_by,
        order: filters.order,
      };
      if (filters.search) params.search = filters.search;
      if (filters.department_id) params.department_id = filters.department_id;
      if (filters.min_salary) params.min_salary = filters.min_salary;
      if (filters.max_salary) params.max_salary = filters.max_salary;

      const res = await axiosClient.get("/employees/", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load employees");
    }
  }
);

// 2. Async Thunk: Create new employee (Admin only)
export const createEmployee = createAsyncThunk(
  "employees/createEmployee",
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/employees/", payload);
      dispatch(fetchEmployees()); 
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to create employee");
    }
  }
);

// 3. Async Thunk: Update existing employee (Admin only)
export const updateEmployee = createAsyncThunk(
  "employees/updateEmployee",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await axiosClient.put(`/employees/${id}`, data);
      dispatch(fetchEmployees()); // Refresh table with updated data
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update employee");
    }
  }
);

// 4. Async Thunk: Delete employee (Admin only)
export const deleteEmployee = createAsyncThunk(
  "employees/deleteEmployee",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await axiosClient.delete(`/employees/${id}`);
      dispatch(fetchEmployees()); // Refresh table & recalculate total_pages
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete employee");
    }
  }
);

// 5. Redux Slice: Holds employee list, pagination metadata, and query filters
const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    items: [],
    total: 0,
    totalPages: 1,
    loading: false,
    error: null,
    filters: {
      page: 1,
      limit: 5,
      search: "",
      department_id: "",
      min_salary: "",
      max_salary: "",
      sort_by: "id",
      order: "asc",
    },
  },
  reducers: {
    setFilter: (state, action) => {
      // Whenever a search/filter/sort changes, reset back to page 1
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage: (state, action) => {
      state.filters.page = action.payload;
    },
    resetFilters: (state) => {
      state.filters = {
        page: 1,
        limit: 5,
        search: "",
        department_id: "",
        min_salary: "",
        max_salary: "",
        sort_by: "id",
        order: "asc",
      };
    },
    clearEmployeeError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.totalPages = action.payload.total_pages;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setFilter, setPage, resetFilters, clearEmployeeError } = employeeSlice.actions;
export default employeeSlice.reducer;