export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          username: string | null
          avatar_url: string | null
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          username?: string | null
          avatar_url?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          username?: string | null
          avatar_url?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      resumes: {
        Row: {
          id: string
          user_id: string
          title: string
          template: string
          personal_info: Json
          professional_summary: string | null
          experience: Json[]
          education: Json[]
          skills: string[]
          projects: Json[]
          certifications: Json[]
          sections: Json
          ats_score: number | null
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          template?: string
          personal_info?: Json
          professional_summary?: string | null
          experience?: Json[]
          education?: Json[]
          skills?: string[]
          projects?: Json[]
          certifications?: Json[]
          sections?: Json
          ats_score?: number | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          template?: string
          personal_info?: Json
          professional_summary?: string | null
          experience?: Json[]
          education?: Json[]
          skills?: string[]
          projects?: Json[]
          certifications?: Json[]
          sections?: Json
          ats_score?: number | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      cover_letters: {
        Row: {
          id: string
          user_id: string
          title: string
          format: string
          sender_info: Json
          recipient_info: Json
          content: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          format?: string
          sender_info?: Json
          recipient_info?: Json
          content?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          format?: string
          sender_info?: Json
          recipient_info?: Json
          content?: Json
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}