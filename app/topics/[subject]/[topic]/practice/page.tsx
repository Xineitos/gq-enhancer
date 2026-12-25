import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Practice" };


interface Props {
  params: Promise<{ subject: string; topic: string }>;
}

// Practice questions were removed; old links go to the topic's lesson.
export default async function PracticeRedirect({ params }: Props) {
  const { subject, topic } = await params;
  redirect(`/topics/${subject}/${topic}`);
}
