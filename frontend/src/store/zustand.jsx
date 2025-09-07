import { create } from "zustand";
import { persist } from "zustand/middleware";
import {axiosPrivate} from '../Services/axios/axios'
import { baseURL } from '../Base/baseUrl';

const useQuestionStore = create(
  persist(
    (set) => ({
      question: [],
      userAnswer: [],
      error: null,
      totalTime: 0,
      trueAnswer: 0,
      falseAnswer: 0,
      auth: {},
      page: 1,
      isFetching: false,  // Flag to track fetching status

      fetchQuestion: async (query) => {
        // Access the current state directly from the store
        //const state = useQuestionStore.getState();

        // Check if a request is already in progress
        // if (state.isFetching) {
        //   return;  // Prevent making the request if already fetching
        // }

        // Set the flag to indicate that the request is in progress
       // set({ isFetching: true });

        try {
          query = query.replace(/^\?/, "");
          var url = `${baseURL}/questions/${query}`;
          const response = await axiosPrivate.get(url);
          //const response = await fetch(`http://127.0.0.1:30000/${query}`);
          const data = await response.data;

          const quiz_id = query.split('/')[0];

          // Iterate over the array and append quiz_id to each object
          data.forEach(item => {
              item.quiz_id = quiz_id;
          });

          console.log(data);

          // Update the state with the new questions
          set({ question: data });
        } catch (error) {
          // Update the state with the error if the request fails
          set({ error: error });
        } finally {
          // Reset the flag to allow future requests
          set({ isFetching: false });
        }
      },

      authUser: (auth) => set((state) => ({ ...state, auth })),
      addAnswer: ({ question, answer }) =>
        set((state) => ({
          ...state,
          userAnswer: [...state.userAnswer, { question, answer }],
        })),
      trueAction: () =>
        set((state) => ({ ...state, trueAnswer: state.trueAnswer + 1 })),
      falseAction: () =>
        set((state) => ({ ...state, falseAnswer: state.falseAnswer + 1 })),
      logoutUser: () =>
        set({
          question: [],
          userAnswer: [],
          error: null,
          totalTime: 0,
          trueAnswer: 0,
          falseAnswer: 0,
          auth: {},
          page: 1,
        }),
      resetQuestion: () =>
        set((state) => ({
          ...state,
          question: [],
          trueAnswer: 0,
          falseAnswer: 0,
          error: null,
          page: 1,
        })),
      setTimeStamp: (time) =>
        set((state) => ({
          ...state,
          totalTime: time,
        })),
      nextPage: () =>
        set((state) => ({
          ...state,
          page: state.page + 1,
        })),
    }),
    {
      name: "question-storage",
    }
  )
);


// const useQuestionStore = create(
//   persist(
//     (set) => ({
//       question: [],
//       userAnswer: [],
//       error: null,
//       totalTime: 0,
//       trueAnswer: 0,
//       falseAnswer: 0,
//       auth: {},
//       page: 1,
//       fetchQuestion: async (query) => {
//         try {
//           const response = await fetch(`https://opentdb.com/api.php${query}`);
//           const data = await response.json();
//           console.log(data);
//           return set((state) => ({ ...state, question: data.results }));
//         } catch (error) {
//           return set((state) => ({ ...state, error: error }));
//         }
//       },

//       authUser: (auth) => set((state) => ({ ...state, auth })),
//       addAnswer: ({ question, answer }) =>
//         set((state) => ({
//           ...state,
//           userAnswer: [...state.userAnswer, { question, answer }],
//         })),
//       trueAction: () =>
//         set((state) => ({ ...state, trueAnswer: state.trueAnswer + 1 })),
//       falseAction: () =>
//         set((state) => ({ ...state, falseAnswer: state.falseAnswer + 1 })),
//       logoutUser: () =>
//         set({
//           question: [],
//           userAnswer: [],
//           error: null,
//           totalTime: 0,
//           trueAnswer: 0,
//           falseAnswer: 0,
//           auth: {},
//           page: 1,
//         }),
//       resetQuestion: () =>
//         set((state) => ({
//           ...state,
//           question: [],
//           trueAnswer: 0,
//           falseAnswer: 0,
//           error: null,
//           page: 1,
//         })),
//       setTimeStamp: (time) =>
//         set((state) => ({
//           ...state,
//           totalTime: time,
//         })),
//       nextPage: () =>
//         set((state) => ({
//           ...state,
//           page: state.page + 1,
//         })),
//     }),
//     {
//       name: "question-storage",
//     }
//   )
// );

export default useQuestionStore;
