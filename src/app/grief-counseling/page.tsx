import type { Metadata } from "next";
import Link from "next/link";
import AreaLinks from "@/components/AreaLinks";
import ConsultCard from "@/components/ConsultCard";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { faq } from "@/lib/faqs";
import { pics } from "@/lib/images";
import { serviceNode } from "@/lib/schema";
import { otherHelp, pastor } from "@/lib/site";

const path = "/grief-counseling";
const description =
  "Biblical grief counseling in Citrus County, FL with Pastor Brandon Bankert in Hernando. Scripture-centered support after the loss of a loved one. Free first consultation.";

export const metadata: Metadata = {
  title: { absolute: "Biblical Grief Counseling in Citrus County, FL" },
  description,
  alternates: { canonical: path },
  openGraph: {
    title: "Biblical Grief Counseling in Citrus County, FL",
    description,
    url: path,
    images: [{ url: pics.hope.src, width: pics.hope.w, height: pics.hope.h, alt: pics.hope.alt }],
  },
};

export default function GriefCounseling() {
  return (
    <>
      <PageHero
        trail={[{ name: "Grief counseling", path }]}
        eyebrow="Grief counseling · Citrus County"
        title="Biblical grief counseling in Citrus County, FL"
        lede={
          <p>
            The loss of someone you love can change every part of daily life. Sit down with {pastor.styled} in Hernando for a listening ear,
            prayer and steady encouragement from Scripture. Your first consultation is free.
          </p>
        }
        photo={pics.hope}
      />

      <section className="bg-paper">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_22rem]">
          <article className="copy max-w-3xl text-lg text-ink/85">
            <p>
              Grief is not something you simply switch off, and there is no single timetable for mourning. The Bible does not ask you to pretend
              that loss does not hurt. Jesus wept at the tomb of Lazarus (John 11:35), and Scripture gives room for sorrow, questions, remembrance
              and hope. You can bring the sadness honestly before God.
            </p>

            <h2>When grief changes everyday life</h2>
            <p>
              Grief may come after the death of a spouse, child, parent, sibling, friend or another person who mattered deeply. It can also follow
              a sudden or traumatic loss. Some days may feel manageable; other days a memory, anniversary or ordinary routine can bring the pain
              back sharply. You do not have to explain away those feelings or rush yourself through them.
            </p>

            <h2>What grief counseling can help you work through</h2>
            <ul>
              <li>Living with the loss of a husband, wife, child, parent, family member or close friend</li>
              <li>Loneliness and the changes that follow a death</li>
              <li>Questions, regret, guilt or things left unsaid</li>
              <li>Anniversaries, holidays and reminders that make grief feel fresh again</li>
              <li>Supporting children or other family members who are grieving</li>
              <li>Finding a way to move through daily responsibilities while making room to mourn</li>
              <li>Questions about God, suffering, death and the hope of the resurrection</li>
            </ul>

            <h2>Hope from Scripture, without rushing the process</h2>
            <p>
              In counseling, {pastor.styled} will listen to your story and help you consider the comfort and promises of God’s Word. Passages such
              as Psalm 23, Psalm 34:18, John 11 and 1 Thessalonians 4:13–18 speak to sorrow, God’s nearness and the Christian hope of resurrection.
              The aim is not to put a quick answer over a deep loss, but to walk through the questions and next steps with compassion and truth.
            </p>

            <h2>How to begin</h2>
            <p>
              Start with a <Link href="/free-consultation">free consultation</Link> at Bethel Baptist Church in Hernando. You can explain what
              happened and what has been hardest. Pastor Brandon will discuss whether pastoral counseling is a helpful fit, what sessions would
              involve and the cost before you decide. Sessions are about an hour.
            </p>

            <h2>Pastoral care and additional support</h2>
            <p>
              Grief can sometimes become overwhelming or affect sleep, health and the ability to function. Biblical counseling can offer spiritual
              encouragement, but it is not a substitute for medical care or licensed mental-health treatment. If you need additional support,
              Pastor Brandon will encourage you to seek it and can provide pastoral care alongside that support.
            </p>
            <p>
              If you feel unsafe or are thinking about harming yourself, call or text 988 in the United States for immediate crisis support. If
              there is immediate danger, call 911.
            </p>

            <h2>Other counseling services</h2>
            <p>
              If you are also carrying anxiety or depression, see{" "}
              <Link href="/christian-counseling-for-depression">Christian counseling for depression and anxiety</Link>. For family strain,
              visit <Link href="/faith-based-counseling">faith-based counseling</Link>.
            </p>
          </article>
          <ConsultCard />
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap pb-16 md:pb-24">
          <Faq title="Questions about biblical grief counseling" items={[faq.therapy, faq.members, faq.cost, faq.confidential, faq.where, faq.start]} />
        </div>
      </section>

      <AreaLinks service="Grief counseling" />
      <CtaBand heading="You do not have to carry grief alone." />
      <JsonLd data={serviceNode("Biblical grief counseling", path, description, "Christian grief counseling", pics.hope)} />
    </>
  );
}
