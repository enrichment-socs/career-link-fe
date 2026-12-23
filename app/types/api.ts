import {type AnnouncementType, EmploymentStatus, type TestType} from "./enum";

export type ApiResponse<T> = {
  message: string;
  data: T;
};

export type User = {
  id: string;
  nim?: string;
  name: string;
  email: string;
  phone: string;
  major?: string;
  gpa: number;
  status?: EmploymentStatus;
  cv: string;
  enrichment_track: string;
  future_position: string;
  skill: string;
  skills: Skill[];
  student_attempts: StudentAttempt[];
  student_enrichment_data: StudentEnrichmentData[];
  session_attendances: Attendance[];
  session_assignment_results: AssignmentResult[];
  partner: string;
  current_position?: string;
  duration: string;
  job_start_date: string;
  job_end_date: string;
  cv_file_path: string;
  company_name?: string;
  business_type?: string;
  university_name?: string;
};

export type StudentEnrichmentData = {
  id:string;
  company:string;
  position:string;
  enrichment_batch:number;
}

export type Skill = {
  id:string;
  name:string;
}

export type ChangeDataRequest = {
  id:string;
  user_id:string;
  user:User;
  new_company:string;
  new_position:string;
  enrichment_batch:number;
  approval_status: string;
  created_at: string;
  updated_at: string|null;
}

export type Announcement = {
  id: string;
  title: string;
  type: AnnouncementType;
  image_path: string;
  description: string;
  created_at: string;
};

export type Certificate = {
  id: string;
  bootcamp: Bootcamp;
  user_id: string;
  user: User;
  created_at: string;
  type: string;
};

export type Bootcamp = {
  id: string;
  name: string;
  short_name: string;
  type_id: string;
  type: BootcampType;
  category_id: string;
  category: BootcampCategory;
  about_this_bootcamp: string;
  image_path: string;
  description: string;
  sessions: Session[];
  speaker_id: string;
  batch:number;
  certificate_program_name: string | null;
  certificate_track: string | null;
  certificate_signatory_name: string | null;
  certificate_signatory_title: string | null;
};

export type BootcampCategory = {
  id: string;
  name: string;
  description: string;
};

export type BootcampType = {
  id: string;
  name: string;
};

export type SessionData = {
  id: string;
  link: string;
  description: string;
};

export type SessionAnnouncement = {
  id: string;
  title: string;
  description: string;
  file_path: string;
};

export type Option = {
  id: string;
  option: string;
  question_id: string;
  is_answer: boolean;
};

export type Question = {
  id: string;
  test_id: string;
  question: string;
  number: number;
  options: Option[];
};

export type SessionTest = {
  id: string;
  type: TestType;
  title: string;
  open_date: Date;
  close_date: Date;
  attempt_count: string;
  minimum_score: number;
};

export type StudentAttempt = {
  id: string;
  test_id: string;
  user_id: string;
  created_at: Date;
  done_at: Date;
  test: SessionTest;
  score: StudentScore;
};

export type StudentScore = {
  id: string;
  user_id: string;
  attempt_id: string;
  score: number;
  user: User;
  attempt?: StudentAttempt;
};

export type Session = {
  id: string;
  bootcamp: Bootcamp;
  session_number: number;
  title: string;
  description: string;
  end_date: Date;
  start_attendance_date: Date;
  materials: SessionData[];
  preTest: SessionTest;
  postTest: SessionTest;
  assignment: Assignment;
};

export type Result = {
  id: string;
  userId: string;
  testId: string;
  score: number;
};

export type Assignment = {
  id: string;
  question_file_path: string;
  answer_file_path: string;
  is_shared: boolean;
  open_date: Date;
  close_date: Date;
};

export type AssignmentAnswer = {
  id: string;
  user_id: string;
  assignment_id: string;
  answer_file_path: string;
  user: User;
};
export type AssignmentResult = {
  id: string;
  user_id: string;
  assignment_id: string;
  result: string;
  user: User;
};

export type Attendance = {
  id: string;
  user: User;
  attendance_type: "clock_in" | "clock_out";
  finished_at: Date;
  session_id: string;
};

export type Enrollment = {
  id: string;
  user: User;
  bootcamp: Bootcamp;
  user_id: string;
  bootcamp_id: string;
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
};

export type EvaluationQuestion = {
  id: string;
  question: string;
  session_id: string;
  type: string;
}

export type EvaluationAnswer = {
  id: string;
  question_id: string;
  session_id: string;
  user_id: string;
  answer: string;
}

export type AnnouncementReply = {
  id: string
  announcement_id: string
  user: User
  content: string
}
