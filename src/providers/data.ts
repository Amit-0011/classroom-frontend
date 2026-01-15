import { Subject } from "@/types";
import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: 'CS101',
        name: 'Introduction to Computer Science',
        department: 'CS',
        description: 'An introductory course covering the basics of computer science, programming, and problem-solving.',
        createdAt: new Date(), // ✅ Date object
        // createdAt: new Date().toISOString()
    },
    {
        id: 2,
        code: 'MATH201',
        name: 'Calculus I',
        department: 'Mathematics',
        description: 'A foundational course in calculus, focusing on limits, derivatives, and integrals.',
        createdAt: new Date(), // ✅ Date object
        // createdAt: new Date().toISOString()
    },
    {
        id: 3,
        code: 'ENG202',
        name: 'English Literature',
        department: 'English',
        description: 'A survey of major works in English literature, exploring themes, styles, and historical contexts.',
        createdAt: new Date(), // ✅ Date object
        // createdAt: new Date().toISOString()
    }
];

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== 'subjects') return { data: [] as TData[], total: 0};

    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    }
  }, 

  getOne: async () => {throw new Error('This function is not present in mock')},
  create: async () => {throw new Error('This function is not present in mock')},
  update: async () => {throw new Error('This function is not present in mock')},
  deleteOne: async () => {throw new Error('This function is not present in mock')},

  getApiUrl: () => '',
}













// import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
// import { API_URL } from "./constants";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });
