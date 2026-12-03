export interface LessonSection {
  heading: string;
  content: string;
  code?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  sections: LessonSection[];
}
