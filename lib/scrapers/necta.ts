import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import type { DivisionCounts, ExamType, NectaCentreResult, SubjectPerformance } from "@/types/results";

// Malampaka Secondary School's NECTA examination centre number.
const CENTRE_LOWER = "s0826";
const CENTRE_UPPER = "S0826";

/**
 * NECTA does not publish an API — results live at predictable-ish URLs that
 * have moved between a couple of hosts over the years, and casing of the
 * centre code is inconsistent between exam types. We try every known
 * pattern in order and use whichever responds first with real content.
 */
export function candidateNectaUrls(exam: ExamType, year: number): string[] {
  const urls: string[] = [];

  if (exam === "acsee") {
    urls.push(`https://onlinesys.necta.go.tz/results/${year}/acsee/results/${CENTRE_LOWER}.htm`);
    urls.push(`https://matokeo.necta.go.tz/results/${year}/acsee/results/${CENTRE_LOWER}.htm`);
    if (year <= 2022) urls.push(`https://maktaba.tetea.org/exam-results/ACSEE${year}/${CENTRE_LOWER}.htm`);
  }

  if (exam === "csee") {
    urls.push(`https://onlinesys.necta.go.tz/results/${year}/csee/results/${CENTRE_LOWER}.htm`);
    urls.push(`https://matokeo.necta.go.tz/results/${year}/csee/results/${CENTRE_LOWER}.htm`);
    if (year <= 2021) urls.push(`https://maktaba.tetea.org/exam-results/CSEE${year}/${CENTRE_LOWER}.htm`);
  }

  if (exam === "ftna") {
    urls.push(`https://onlinesys.necta.go.tz/results/${year}/ftna/results/${CENTRE_UPPER}.htm`);
    urls.push(`https://matokeo.necta.go.tz/results/${year}/ftna/results/${CENTRE_UPPER}.htm`);
    if (year <= 2022) urls.push(`https://maktaba.tetea.org/exam-results/FTNA${year}/${CENTRE_UPPER}.htm`);
  }

  return urls;
}

function cellsOfRow($row: cheerio.Cheerio<AnyNode>, $: cheerio.CheerioAPI): string[] {
  return $row
    .find("td,th")
    .map((_, el) => $(el).text().replace(/\s+/g, " ").trim())
    .get();
}

/**
 * Parses a NECTA centre result page. Written defensively against markup
 * quirks: rather than relying on fixed table positions, it reads every
 * table's header row and classifies the table by the labels it contains
 * (this is what makes it survive NECTA changing table order/styling).
 *
 * Returns null if the page doesn't look like a real, published result
 * (e.g. results not yet released for that year, or a 404 page).
 */
export function parseNectaCentrePage(
  html: string,
  meta: { exam: ExamType; year: number; sourceUrl: string }
): NectaCentreResult | null {
  const $ = cheerio.load(html);
  const bodyText = $("body").text().replace(/\s+/g, " ");

  if (!/MALAMPAKA/i.test(bodyText)) return null;

  let centre = "";
  let centreName = "";
  let region = "";
  let passed = 0;
  let gpa = 0;
  let grade = "";
  let registered = 0;
  let absent = 0;
  let sat = 0;
  let withheld = 0;
  let clean = 0;
  const divisions: DivisionCounts = { I: 0, II: 0, III: 0, IV: 0, zero: 0 };
  const subjects: SubjectPerformance[] = [];

  const titleMatch = bodyText.match(/S\d{4}\s+[A-Z .'-]+SECONDARY SCHOOL/);
  if (titleMatch) {
    const [code, ...rest] = titleMatch[0].split(/\s+/);
    centre = code;
    centreName = rest.join(" ").trim();
  }

  $("table").each((_, table) => {
    const $table = $(table);
    const rows = $table.find("tr").toArray();
    if (!rows.length) return;

    const headerCells = cellsOfRow($(rows[0]), $).map((c) => c.toUpperCase());

    // Centre overall performance (label/value pairs anywhere in the table).
    for (const row of rows) {
      const cells = cellsOfRow($(row), $);
      if (cells.length < 2) continue;
      const label = cells[0].toUpperCase();

      if (label.includes("EXAMINATION CENTRE REGION")) region = cells[1];

      if (label.includes("TOTAL PASSED CANDIDATES")) {
        passed = parseInt(cells[1], 10) || 0;
      }

      if (label.includes("EXAMINATION CENTRE GPA")) {
        const m = cells[1].match(/([\d.]+)\s*GRADE\s*([A-Z])\s*\(([^)]+)\)/i);
        if (m) {
          gpa = parseFloat(m[1]);
          grade = `${m[2]} (${m[3]})`;
        } else {
          const num = cells[1].match(/[\d.]+/);
          if (num) gpa = parseFloat(num[0]);
        }
      }
    }

    // Division performance table: REGIST, ABSENT, SAT, WITHHELD, NO-CA,
    // CLEAN, DIV I, DIV II, DIV III, DIV IV, DIV 0
    if (headerCells.some((c) => c.includes("REGIST")) && headerCells.some((c) => c.includes("DIV I"))) {
      const dataRow = rows[1];
      if (dataRow) {
        const cells = cellsOfRow($(dataRow), $);
        const idx = (label: string) => headerCells.findIndex((c) => c.replace(/\s+/g, "") === label);
        const num = (label: string) => {
          const i = idx(label);
          return i >= 0 && cells[i] !== undefined ? parseInt(cells[i], 10) || 0 : 0;
        };
        registered = num("REGIST");
        absent = num("ABSENT");
        sat = num("SAT");
        withheld = num("WITHHELD");
        clean = num("CLEAN");
        divisions.I = num("DIVI");
        divisions.II = num("DIVII");
        divisions.III = num("DIVIII");
        divisions.IV = num("DIVIV");
        divisions.zero = num("DIV0");
      }
    }

    // Subjects performance table:
    // CODE | SUBJECT NAME | REG | SAT | NO-CA | W/HD | CLEAN | PASS | GPA | COMPETENCY LEVEL
    if (headerCells.some((c) => c.includes("SUBJECT NAME"))) {
      for (const row of rows.slice(1)) {
        const cells = cellsOfRow($(row), $);
        if (cells.length < 9) continue;
        const [code, name, reg, satC, , , cleanC, pass, gpaC, competency] = cells;
        if (!code || !/^\d+$/.test(code)) continue;
        subjects.push({
          code,
          name,
          registered: parseInt(reg, 10) || 0,
          sat: parseInt(satC, 10) || 0,
          clean: parseInt(cleanC, 10) || 0,
          pass: parseInt(pass, 10) || 0,
          gpa: parseFloat(gpaC) || 0,
          competency: competency ?? "",
        });
      }
    }
  });

  // If we found the school name but nothing else, the page probably isn't
  // a results page (e.g. a placeholder/coming-soon page) — treat as absent.
  if (!passed && subjects.length === 0) return null;

  return {
    centre: centre || CENTRE_UPPER,
    centreName: centreName || "MALAMPAKA SECONDARY SCHOOL",
    region,
    exam: meta.exam,
    year: meta.year,
    registered,
    absent,
    sat,
    withheld,
    clean,
    passed,
    gpa,
    grade,
    divisions,
    subjects,
    sourceUrl: meta.sourceUrl,
    fetchedAt: new Date().toISOString(),
  };
}

export async function fetchNectaCentreResult(
  exam: ExamType,
  year: number
): Promise<NectaCentreResult | null> {
  const urls = candidateNectaUrls(exam, year);

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "MalampakaSecondarySchool/1.0 (+contact via school office)" },
        cache: "no-store",
      });
      if (!res.ok) continue;

      const html = await res.text();
      const parsed = parseNectaCentrePage(html, { exam, year, sourceUrl: url });
      if (parsed) return parsed;
    } catch {
      // Network error / timeout on this candidate — try the next one.
    }
  }

  return null;
}
