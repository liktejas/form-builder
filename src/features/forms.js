import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    availableItems: [
        { id: "text", name: "Text" },
        { id: "dropdown", name: "Dropdown" },
        { id: "checkbox", name: "Checkbox" },
        { id: "date", name: "Date" },
        { id: "file", name: "File" },
    ],
    droppedItems: [],
    history: [[]],
    currentIndex: 0,
    draggingIndex: null,
    draggingFromDropped: false,
    preview: false,
    isSaved: false,
};

const formSlice = createSlice({
    name: 'forms',
    initialState,
    reducers: {
        setItemsDropped: (state, action) => {
            state.droppedItems = action.payload;
        },
        setHistory: (state, action) => {
            state.history = action.payload;
        },
        setCurrentIndex: (state, action) => {
            state.currentIndex = action.payload;
        },
        setDraggingIndex: (state, action) => {
            state.draggingIndex = action.payload;
        },
        setDraggingFromDropped: (state, action) => {
            state.draggingFromDropped = action.payload;
        },
        setPreview: (state, action) => {
            state.preview = action.payload;
        },
        setSaved: (state, action) => {
            state.isSaved = action.payload;
        }
    },
});

export default formSlice.reducer;
export const { setItemsDropped, setHistory, setCurrentIndex, setDraggingIndex, setDraggingFromDropped, setPreview, setSaved } = formSlice.actions;