// Real lessons for GQ Learning Path topics, by path id. Topics without a real lesson
// fall back to the skeleton placeholder (lib/paths/skeleton.ts).
import type { Lesson } from "../types";
import { javaEngineerLessons } from "./java-engineer";
import { javaAdvancedLessons } from "./java-engineer-advanced";
import { javaSpringLessons } from "./java-engineer-spring";
import { javaUnixLessons } from "./java-engineer-unix";
import { dataEngineerAzureLessons } from "./data-engineer-azure";
import { dataEngineerCoreLessons } from "./data-engineer-core";
import { dataEngineerAwsLessons } from "./data-engineer-aws";
import { fullStackLessons } from "./full-stack";
import { uiHtmlCssLessons } from "./ui-engineer-html-css";
import { uiJsReactLessons } from "./ui-engineer-js-react";
import { dotnetCSharpLessons } from "./dotnet-csharp";
import { dotnetAspNetLessons } from "./dotnet-aspnet";
import { dotnetJsLessons } from "./dotnet-js";
import { sdetQaLessons } from "./sdet-qa";
import { sdetToolsLessons } from "./sdet-tools";
import { tpmPlanningLessons } from "./tpm-planning";
import { tpmPeopleLessons } from "./tpm-people";
import { tpmOrgLessons } from "./tpm-org";
import { jmeterLessons } from "./jmeter";
import { datadogLessons } from "./datadog";
import { messagingLessons } from "./messaging";
import { fintechLessons } from "./fintech";
import { sdlcLessons } from "./sdlc";

export const realPathLessons: Record<string, Lesson[]> = {
  "java-engineer": [...javaEngineerLessons, ...javaAdvancedLessons, ...javaSpringLessons, ...javaUnixLessons],
  "data-engineer": [...dataEngineerAzureLessons, ...dataEngineerCoreLessons],
  "data-engineer-aws": dataEngineerAwsLessons,
  "full-stack-engineer": fullStackLessons,
  "ui-engineer": [...uiHtmlCssLessons, ...uiJsReactLessons],
  "dotnet-engineer": [...dotnetCSharpLessons, ...dotnetAspNetLessons, ...dotnetJsLessons],
  sdet: [...sdetQaLessons, ...sdetToolsLessons],
  "technical-project-manager": [...tpmPlanningLessons, ...tpmPeopleLessons, ...tpmOrgLessons],
  // Custom courses (not GQ)
  "jmeter-performance": jmeterLessons,
  "datadog-observability": datadogLessons,
  "messaging-queues": messagingLessons,
  "fintech-banking": fintechLessons,
  "sdlc-delivery": sdlcLessons,
};

const realKeys = new Set(
  Object.entries(realPathLessons).flatMap(([subject, lessons]) => lessons.map((l) => `${subject}/${l.slug}`))
);

export function hasRealLesson(subject: string, slug: string): boolean {
  return realKeys.has(`${subject}/${slug}`);
}
