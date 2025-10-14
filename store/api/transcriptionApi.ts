import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../index';

const API_BASE_URL = 'http://localhost:8000';

export interface Transcription {
  id: string;
  filename: string;
  transcription: string;
  summary: string;
  duration: number;
  file_size: number;
  user_id: string;
  created_at: string;
}

export interface TranscribeRequest {
  file: File;
}

export interface TranscribeResponse {
  id: string;
  filename: string;
  transcription: string;
  summary: string;
  duration: number;
  file_size: number;
  user_id: string;
  created_at: string;
}

export const transcriptionApi = createApi({
  reducerPath: 'transcriptionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1/transcriptions`,
    credentials: 'include',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Transcription'],
  endpoints: (builder) => ({
    getTranscriptions: builder.query<Transcription[], void>({
      query: () => '/',
      providesTags: ['Transcription'],
    }),
    getTranscription: builder.query<Transcription, string>({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'Transcription', id }],
    }),
    transcribe: builder.mutation<TranscribeResponse, TranscribeRequest>({
      query: ({ file }) => {
        const formData = new FormData();
        formData.append('file', file, file.name);
        return {
          url: '/',
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Transcription'],
    }),
    deleteTranscription: builder.mutation<void, string>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Transcription'],
    }),
    updateSummary: builder.mutation<Transcription, { id: string; summary: string }>({
      query: ({ id, summary }) => ({
        url: `/${id}/summary`,
        method: 'PATCH',
        body: { summary },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Transcription', id }],
    }),
  }),
});

export const {
  useGetTranscriptionsQuery,
  useGetTranscriptionQuery,
  useTranscribeMutation,
  useDeleteTranscriptionMutation,
  useUpdateSummaryMutation,
} = transcriptionApi;
