import { createSlice } from "@reduxjs/toolkit";
import { setData, getData } from "../localstorage/local.js";

const blogslice = createSlice({
    name: "test",
    initialState: {
        blog: getData() || []
    },
    reducers: {
        addBlog: (state, action) => {
            console.log("this is action", action.payload);
            state.blog.push(action.payload);
            setData(state.blog);
        },
        deleteBlog: (state, action) => {
            const id = action.payload;
            state.blog = state.blog.filter((item) => item.id !== id);
            setData(state.blog);
        },
        editBlog: (state, action) => {
            const updateData = action.payload;
            state.blog = state.blog.map((item) =>
                item.id === updateData.id ? updateData : item
            );
            setData(state.blog);
        }
    }
});

export const { addBlog, deleteBlog, editBlog } = blogslice.actions;
export default blogslice.reducer;