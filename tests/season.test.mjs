import assert from "node:assert/strict";
import { test } from "node:test";
import { SEASON_2_CAMPAIGNS } from "../domains/game-content/data/season-2.ts";
import { formatSeasonDate, getBrtDate, getCampaignStatus } from "../domains/game-content/services/season-calendar.ts";
import { getAvailableQuestGroups } from "../domains/checklist/services/quest-availability.ts";

test("season dates use BRT even when the UTC date has already changed", () => {
  assert.equal(getBrtDate(new Date("2026-12-30T02:59:59Z")), "2026-12-29");
  assert.equal(getBrtDate(new Date("2026-12-30T03:00:00Z")), "2026-12-30");
  assert.equal(getBrtDate(new Date("2027-01-01T02:00:00Z")), "2026-12-31");
  assert.equal(formatSeasonDate("2027-01-06"), "06/01/2027");
});

test("campaigns distinguish upcoming, active, maintenance day and ended without inventing a cutoff time", () => {
  const campaign = { startsOn: "2026-12-16", endsOn: "2026-12-30" };
  assert.equal(getCampaignStatus(campaign, "2026-12-15"), "upcoming");
  assert.equal(getCampaignStatus(campaign, "2026-12-16"), "active");
  assert.equal(getCampaignStatus(campaign, "2026-12-29"), "active");
  assert.equal(getCampaignStatus(campaign, "2026-12-30"), "maintenance");
  assert.equal(getCampaignStatus(campaign, "2026-12-31"), "ended");
});

test("dated checklist tasks disappear outside their campaign while ordinary tasks and source data are preserved", () => {
  const groups = [{ id: "routine", quests: [{ id: "ordinary", title: "Rotina" }] }, {
    id: "campaign", quests: [{ id: "winter", title: "Inverno", startsOn: "2026-12-16", endsOn: "2026-12-30", note: "Resgatar" }],
  }];
  assert.equal(getAvailableQuestGroups(groups, null).length, 1);
  assert.equal(getAvailableQuestGroups(groups, "2026-12-15").length, 1);
  assert.equal(getAvailableQuestGroups(groups, "2026-12-29").length, 2);
  assert.match(getAvailableQuestGroups(groups, "2026-12-30")[1].quests[0].note, /Manutenção hoje/);
  assert.deepEqual(getAvailableQuestGroups(groups, "2026-12-31"), [groups[0]]);
  assert.equal(groups[1].quests[0].note, "Resgatar");
});

test("winter tasks expire independently of attendance and long season campaigns", () => {
  const groups = [{ id: "season", quests: SEASON_2_CAMPAIGNS.map((campaign) => ({ ...campaign, title: campaign.task })) }];
  const on = (today) => getAvailableQuestGroups(groups, today).flatMap((group) => group.quests.map((quest) => quest.id));
  assert.ok(on("2026-12-29").includes("s2-winter-currency"));
  assert.ok(!on("2026-12-31").includes("s2-winter-currency"));
  assert.ok(on("2026-12-31").includes("s2-winter-attendance"));
  assert.ok(!on("2027-01-07").includes("s2-shugo-winter"));
  assert.ok(on("2027-01-07").includes("s2-second-journey"));
  assert.ok(on("2027-01-21").includes("s2-attendance"));
  assert.deepEqual(on("2027-03-11"), []);
});
