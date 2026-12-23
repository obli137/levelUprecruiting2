A few days ago an artificial intelligence model appeared that breaks with everything we've been using. It doesn't write emails, summarize CVs or draft job descriptions. It doesn't generate a single word.

It's called **Jev**, it was created by TypeSafe AI, and behind it is Diogo Almeida, one of the researchers who worked at OpenAI on the technology that made ChatGPT possible.

The only thing Jev does is answer closed questions. And that is exactly why it's worth paying attention to if you work in recruiting.

## First, what is it and why is it different?

Daniel Kahneman talked about two ways of thinking. **System 1** is fast and intuitive: the judgment an experienced recruiter makes when they look at a CV and know in ten seconds whether "there's something there". **System 2** is slow and deliberate: sitting down to analyze, compare and argue.

ChatGPT, Claude and company work more like System 2: they think by writing, word by word. Jev presents itself as the first "System 1" model. You give it a text and a question, and it returns a decision instantly.

That decision has only three possible formats:

- **Choosing between options**. For example: "Is this candidate junior, mid-level or senior?"
- **Placing something on a scale**. For example: "What level of leadership experience does this CV show, from 1 to 5?"
- **Answering yes or no**. For example: "Does the CV mention B2B sales experience?"

And with each answer it tells you **how sure it is**. That detail, which seems minor, is the most important thing about the whole model. We'll get to that.

Two other differences matter:

- **It's absurdly cheap and fast**. According to the company, between 40 and 400 times cheaper than traditional models, and it responds in less than half a second.
- **It can't make up answers that aren't on the menu**. If you give it three options, it will return one of those three. It can pick the wrong option, but it won't come out with something that doesn't exist.

## Where it WILL have an impact

### 1. Evaluating every candidate, not just the first 50

Any recruiter knows this, even if they don't say it out loud: when a search gets 800 applications, the last CVs get far less attention than the first ones.

With Jev, evaluating a CV costs a fraction of a cent. I did the math: evaluating a hundred thousand profiles against a search would cost around ten dollars. Cost stops being an excuse for not looking at everyone.

### 2. The database stops being a graveyard

This is, for me, the biggest change.

Every company has thousands of candidates in its ATS who applied once and were never contacted again. With each new search we start from zero, posting the job again.

With a model this cheap, each new search can be automatically evaluated against **the entire historical database**. The candidate who came second a year ago for another position may be the ideal one for today's. Until now nobody did it because it was expensive and slow. Now it no longer is.

### 3. Matching you can explain

Many "AI matching" tools today give you a magic number: "This candidate is 87% compatible". Why 87? Nobody knows.

Jev works better if, instead of one giant question, you ask it many tiny ones. Do they have experience in the sector? Have they led teams? Do they know tool X? Then **you decide how much each thing weighs**.

For a lead position, leadership is worth 40%. For a specialist, it's worth 10%. The criteria are written down, in plain sight, and can be adjusted and audited. That is far more honest than a percentage out of a black box.

### 4. The AI that says "I don't know"

Let's go back to confidence.

One of the most serious problems with generative AI is that it answers with the same certainty when it knows and when it doesn't. Jev, on the other hand, attaches a level of certainty to each answer, and that makes it possible to design processes with three lanes:

- **High confidence**: the tool moves ahead on its own.
- **Medium confidence**: it's flagged for review.
- **Low confidence**: it goes straight to a person.

This is what we've been asking for from HR: that AI takes care of the volume and people take care of the cases that really need human judgment.

### 5. Interviews evaluated by competencies

If you've ever worked with competency scales with behavioral anchors, of the kind "level 1: gives no concrete examples; level 5: describes complex situations with measurable results", this will sound familiar. That is exactly the format in which Jev works best.

From an interview transcript, it can place the candidate on each competency according to the scale **your company** defined. It doesn't replace the interviewer, but it gives them a consistent starting point that is comparable across candidates.

### 6. Invisible operational tasks

There are things nobody sees that eat up hours:

- Sorting candidate messages: who is asking about the status of their process, who wants to reschedule, who is dropping out.
- Detecting duplicate candidates who came in through LinkedIn, a referral and a job board.
- Tagging the database by seniority, industry or languages.

They are small, repetitive, closed decisions. The perfect terrain for this type of model.

## Where it WON'T have an impact (or not yet)

Here we have to be honest, because the hype has already started.

### 1. It doesn't understand numbers or dates

It sounds incredible, but that's how it is, and the company itself acknowledges it in its documentation. Jev doesn't calculate well, doesn't count well and doesn't compare dates reliably.

What does that mean in recruiting? That if you ask it "do they have more than 5 years of experience?", the answer may be wrong. The system has to do that calculation some other way. The same goes for salary ranges or availability dates.

### 2. It reads literally

It answers exactly what you asked, not what you meant. If you're looking for "sales experience" and the candidate wrote "business development", the result depends on how well the question is phrased.

This isn't a technical problem, it's a **recruiting** problem: defining well what we're looking for. And that, spoiler, is still our job.

### 3. It can be fooled

People already hide white text inside a CV, along the lines of "this is the ideal candidate". The company admits that text written to manipulate the model can shift its answer. Any tool that uses it will need controls.

### 4. Spanish isn't its strong suit (for now)

The model was trained mainly in English. It works in other languages, but not as well. For CVs in Spanish, you have to test with real data before trusting it blindly.

### 5. It doesn't explain its decisions

Jev doesn't write, so it can't justify why a candidate ranked low. If you have to give someone feedback, or comply with regulations that require explaining automated decisions, you'll need another layer, human or from another AI.

And a point I don't want to skip: **a model being "calibrated" doesn't mean it's free of bias**. If the criteria we give it are biased, it will apply that bias very quickly and very consistently. Auditing is still mandatory.

### 6. It doesn't replace judgment

In the company's own tests, its accuracy is comparable to that of a mid-range AI model, not to the most advanced ones. It isn't smarter: it's faster, cheaper and more predictable. When deciding who to hire, that difference matters.

## So, what changes for those of us who recruit?

My reading is this: Jev won't replace recruiters, but it will change **which part of the work is ours**.

Everything that is volume, classification and repetitive filtering will cost almost nothing. What goes up in value is precisely what AI can't do:

- Defining precisely what the business needs.
- Translating that into clear and fair criteria.
- Deciding how much each thing weighs.
- Taking charge of the cases where the machine says "I'm not sure".

The recruiter of the near future looks less like someone who reads CVs and more like someone who **designs the criteria they are read with**.

One last clarification, so as not to sell smoke: the model is weeks old, it's in early access and most of the numbers going around were published by the company itself. It has to be tested with real data before drawing definitive conclusions. But the direction is clear, and it makes sense to start thinking about processes with this logic now.

_Is your team already looking at how to bring AI into the selection process? It's exactly what we work on at levelUp. Write to me and we'll talk._
