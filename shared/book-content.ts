export interface BookSection {
  id: string;
  title: string;
  content: string;
}

export interface BookContent {
  title: string;
  author: string;
  sections: BookSection[];
}

export const bookContent: BookContent = {
  title: "Tractatus Logico-Philosophicus",
  author: "Ludwig Wittgenstein",
  sections: [
    {
      id: "introduction",
      title: "Introduction by Bertrand Russell",
      content: `MR WITTGENSTEIN'S Tractatus Logico-Philosophicus, whether or not it prove to give the ultimate truth on the matters with which it deals, certainly deserves, by its breadth and scope and profundity, to be considered an important event in the philosophical world. Starting from the principles of Symbolism and the relations which are necessary between words and things in any language, it applies the result of this inquiry to various departments of traditional philosophy, showing in each case how traditional philosophy and traditional solutions arise out of ignorance of the principles of Symbolism and out of misuse of language.

The logical structure of propositions and the nature of logical inference are first dealt with. Thence we pass successively to Theory of Knowledge, Principles of Physics, Ethics, and finally the Mystical (das Mystische).

In order to understand Mr Wittgenstein's book, it is necessary to realize what is the problem with which he is concerned. In the part of his theory which deals with Symbolism he is concerned with the conditions which would have to be fulfilled by a logically perfect language.`
    },
    {
      id: "preface",
      title: "Preface",
      content: `This book will perhaps only be understood by those who have themselves already thought the thoughts which are expressed in it—or similar thoughts. It is therefore not a text-book. Its object would be attained if there were one person who read it with understanding and to whom it afforded pleasure.

The book deals with the problems of philosophy and shows, as I believe, that the method of formulating these problems rests on the misunderstanding of the logic of our language. Its whole meaning could be summed up somewhat as follows: What can be said at all can be said clearly; and whereof one cannot speak thereof one must be silent.

The book will, therefore, draw a limit to thinking, or rather—not to thinking, but to the expression of thoughts; for, in order to draw a limit to thinking we should have to be able to think both sides of this limit (we should therefore have to be able to think what cannot be thought).`
    },
    {
      id: "proposition-1",
      title: "1. The World as Totality of Facts",
      content: `1 The world is everything that is the case.

1.1 The world is the totality of facts, not of things.

1.11 The world is determined by the facts, and by these being all the facts.

1.12 For the totality of facts determines both what is the case, and also all that is not the case.

1.13 The facts in logical space are the world.

1.2 The world divides into facts.

1.21 Any one can either be the case or not be the case, and everything else remain the same.`
    },
    {
      id: "proposition-2",
      title: "2. What is the Case",
      content: `2 What is the case, the fact, is the existence of atomic facts.

2.01 An atomic fact is a combination of objects (entities, things).

2.011 It is essential to a thing that it can be a constituent part of an atomic fact.

2.012 In logic nothing is accidental: if a thing can occur in an atomic fact the possibility of that atomic fact must already be prejudged in the thing.

2.013 Each thing is, as it were, in a space of possible atomic facts. I can think of this space as empty, but not of the thing without the space.

2.014 Objects contain the possibility of all states of affairs.

2.015 The possibility of its occurrence in atomic facts is the form of the object.

2.02 The object is simple.

2.021 Objects form the substance of the world. Therefore they cannot be compound.`
    },
    {
      id: "proposition-3",
      title: "3. Logical Pictures of Facts",
      content: `3 The logical picture of a fact is a thought.

3.001 "An atomic fact is thinkable"—means: we can imagine it.

3.01 The totality of true thoughts is a picture of the world.

3.02 The thought contains the possibility of the state of affairs which it thinks. What is thinkable is also possible.

3.03 We cannot think anything unlogical, for otherwise we should have to think unlogically.

3.031 It used to be said that God could create everything, except what was contrary to the laws of logic. The truth is, we could not say of an "unlogical" world how it would look.

3.032 To present in language anything which "contradicts logic" is as impossible as in geometry to present by its co-ordinates a figure which contradicts the laws of space; or to give the co-ordinates of a point which does not exist.

3.1 In the proposition the thought is expressed perceptibly through the senses.

3.11 We use the sensibly perceptible sign (sound or written sign, etc.) of the proposition as a projection of the possible state of affairs. The method of projection is the thinking of the sense of the proposition.`
    },
    {
      id: "proposition-4", 
      title: "4. Propositions as Pictures of Reality",
      content: `4 The thought is the significant proposition.

4.001 The totality of propositions is the language.

4.002 Man possesses the capacity of constructing languages, in which every sense can be expressed, without having an idea how and what each word means—just as one speaks without knowing how the single sounds are produced.

4.003 Most propositions and questions that have been written about philosophical matters are not false but senseless. We cannot, therefore, answer questions of this kind at all, but only state their senselessness.

4.01 The proposition is a picture of reality. The proposition is a model of the reality as we think it is.

4.011 At the first glance the proposition—say as it stands printed on paper—does not seem to be a picture of the reality of which it treats. But nor does the musical score appear at first sight to be a picture of a musical piece; nor does our phonetic spelling (letters) seem to be a picture of our spoken language.

4.1 The proposition shows its sense. The proposition shows how things stand, if it is true. And it says, that they do so stand.`
    },
    {
      id: "proposition-5",
      title: "5. Truth-Functions of Elementary Propositions", 
      content: `5 Propositions are truth-functions of elementary propositions. (An elementary proposition is a truth-function of itself.)

5.01 Elementary propositions are the truth-arguments of propositions.

5.02 It is natural to confuse the arguments of functions with the indices of names. For I recognize the meaning from the argument just as much as from the index.

5.1 Truth-functions can be ordered in series. That is the foundation of the theory of probability.

5.11 If the truth-grounds which are common to a number of propositions are all also truth-grounds of some one proposition, then we say that the truth of this proposition follows from the truth of those propositions.

5.12 In particular the truth of a proposition "p" follows from that of a proposition "q", if all the truth-grounds of the latter are truth-grounds of the former.

5.13 That the truth of one proposition follows from the truth of other propositions, we perceive from the structure of the propositions.

5.134 From an elementary proposition no other can be inferred.

5.135 In no way can an inference be made from the existence of one state of affairs to the existence of another entirely different from it.`
    },
    {
      id: "proposition-6",
      title: "6. General Form of Truth-Functions",
      content: `6 The general form of truth-function is: [p̄, ξ̄, N(ξ̄)]. This is the general form of proposition.

6.001 This says nothing else than that every proposition is the result of successive applications of the operation N(ξ̄) to the elementary propositions.

6.1 The propositions of logic are tautologies.

6.11 The propositions of logic therefore say nothing. (They are the analytical propositions.)

6.2 Mathematics is a logical method. The propositions of mathematics are equations, and therefore pseudo-propositions.

6.21 A proposition of mathematics does not express a thought.

6.3 Logical research means the investigation of all regularity. And outside logic all is accident.

6.4 All propositions are of equal value.

6.41 The sense of the world must lie outside the world. In the world everything is as it is and happens as it does happen. In it there is no value—and if there were, it would be of no value.

6.42 Hence also there can be no ethical propositions. Propositions cannot express anything higher.

6.421 It is clear that ethics cannot be expressed. Ethics are transcendental. (Ethics and aesthetics are one.)

6.5 For an answer which cannot be expressed the question too cannot be expressed. The riddle does not exist.

6.52 We feel that even if all possible scientific questions be answered, the problems of life have still not been touched at all. Of course there is then no question left, and just this is the answer.

6.521 The solution of the problem of life is seen in the vanishing of this problem.

6.522 There is indeed the inexpressible. This shows itself; it is the mystical.`
    },
    {
      id: "proposition-7",
      title: "7. Whereof One Cannot Speak",
      content: `7 Whereof one cannot speak, thereof one must be silent.`
    }
  ]
};

export function getFullDocumentContent(): string {
  return bookContent.sections
    .map(section => `${section.title}\n\n${section.content}`)
    .join('\n\n');
}