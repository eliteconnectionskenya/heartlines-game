(() => {
  'use strict';

  const root = document.getElementById('game');
  const chapterLabel = document.getElementById('chapter-label');
  const toast = document.getElementById('toast');
  if (!root || !chapterLabel || !toast) {
    throw new Error('The game page is missing a required element.');
  }

  const SAVE_KEY = 'heartlines_save_v1';
  const freshState = () => ({
    player: { name: '', gender: 'female', personality: 'warm' },
    scene: 'welcome',
    step: 0,
    relationships: { Daniel: 0, Amara: 0, Kevin: 0 },
    flags: {},
    history: []
  });

  function load() {
    try {
      return Object.assign(freshState(), JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'));
    } catch (error) {
      return freshState();
    }
  }

  let state = load();
  let selectedGender = state.player.gender || 'female';
  let selectedPersonality = state.player.personality || 'warm';
  let soundOn = false;

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (error) {
      notify('Progress could not be saved on this device.');
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function shell(html) {
    root.innerHTML = '<div class="screen-enter">' + html + '</div>';
  }

  function setScene(scene) {
    state.scene = scene;
    save();
    render();
  }

  function button(label, action, kind) {
    return '<button class="' + (kind || 'primary-button') + '" data-action="' + action + '">' + label + '</button>';
  }

  function cover() {
    return '<div class="cover-art"><div class="cover-caption">Some stories begin unexpectedly.</div></div>';
  }

  function welcome() {
    chapterLabel.textContent = 'YOUR STORY BEGINS';
    shell(
      '<div class="eyebrow">An interactive romance story</div>' +
      '<h1 class="hero-title">Every heart has<br>a story.</h1>' +
      '<p class="hero-sub">A new city. Unexpected connections. Decisions that stay with you. Step into a world where the smallest choice can change everything.</p>' +
      cover() +
      '<div class="panel"><div class="eyebrow">HEARTLINES · EPISODE ONE</div><h2>The Invitation</h2>' +
      '<p class="muted">Create your character and get ready for one very unexpected evening.</p>' +
      '<div style="margin-top:20px">' + button('CREATE YOUR CHARACTER →', 'character') + '</div>' +
      '<p class="small-note">Free to play · Your progress is saved on this device.</p></div>'
    );
  }

  function character() {
    chapterLabel.textContent = 'CHARACTER CREATION';
    shell(
      '<div class="eyebrow">Before the story begins</div>' +
      '<h1 class="hero-title">First, there is you.</h1>' +
      '<p class="hero-sub">Make this story yours. You can change your mind as your story unfolds.</p>' +
      '<div class="panel">' +
      '<label class="field-label" for="player-name">Your first name</label>' +
      '<input class="text-input" id="player-name" maxlength="18" placeholder="What should we call you?" value="' + esc(state.player.name) + '">' +
      '<span class="field-label">Choose your character</span><div class="choice-grid">' +
      '<button class="choice-card ' + (selectedGender === 'female' ? 'selected' : '') + '" data-gender="female"><strong>♀ Woman</strong><small>Experience the story as a woman.</small></button>' +
      '<button class="choice-card ' + (selectedGender === 'male' ? 'selected' : '') + '" data-gender="male"><strong>♂ Man</strong><small>Experience the story as a man.</small></button></div>' +
      '<span class="field-label">Your personality</span><div class="choice-grid">' +
      '<button class="choice-card ' + (selectedPersonality === 'warm' ? 'selected' : '') + '" data-personality="warm"><strong>Warm-hearted</strong><small>You lead with kindness and openness.</small></button>' +
      '<button class="choice-card ' + (selectedPersonality === 'bold' ? 'selected' : '') + '" data-personality="bold"><strong>Bold &amp; confident</strong><small>You say what you mean.</small></button>' +
      '<button class="choice-card ' + (selectedPersonality === 'playful' ? 'selected' : '') + '" data-personality="playful"><strong>Playful</strong><small>Humor is your secret weapon.</small></button>' +
      '<button class="choice-card ' + (selectedPersonality === 'reserved' ? 'selected' : '') + '" data-personality="reserved"><strong>Quiet observer</strong><small>You take your time to open up.</small></button></div>' +
      '<div class="error" id="name-error"></div><div style="margin-top:14px">' +
      button('LET THE STORY BEGIN →', 'begin') + '</div></div>'
    );
  }

  function begin() {
    const input = document.getElementById('player-name');
    const name = input ? input.value.trim() : '';
    if (!name) {
      document.getElementById('name-error').textContent = 'Please enter a name to continue.';
      if (input) input.focus();
      return;
    }
    state.player = { name: name.slice(0, 18), gender: selectedGender, personality: selectedPersonality };
    state.scene = 'party';
    state.step = 0;
    state.relationships = { Daniel: 0, Amara: 0, Kevin: 0 };
    state.flags = {};
    state.history = [];
    save();
    render();
  }

  const scenes = [
    {
      location: '8:47 PM · OUTSIDE THE PARTY',
      art: 'party',
      title: 'The invitation',
      text: 'You have been in the city for three weeks. Long enough to learn the roads, not long enough to call it home.\\n\\nYour phone lights up. Maya — the one friend who refuses to let you become a full-time homebody.',
      speaker: 'MAYA',
      line: 'Where are you? Please tell me you are not cancelling again. 😂',
      next: 'You look at the apartment door, then at the message. Maybe one night out will not hurt.'
    },
    {
      location: '8:55 PM · THE LIVING ROOM',
      art: 'party',
      title: 'Three new faces',
      text: 'The apartment is alive with music and conversation. Warm lights spill across the balcony. Maya spots you and waves you over.\\n\\n“Finally! Come, I want you to meet some people.”',
      speaker: 'MAYA',
      line: 'This is Daniel, Amara and Kevin. Everyone, this is my favourite new person in the city.',
      next: 'Three smiles. Three very different first impressions.'
    },
    {
      location: '9:02 PM · FIRST IMPRESSIONS',
      art: 'party',
      title: 'Not what you expected',
      text: 'Daniel gives you a small, thoughtful smile. He is quieter than everyone else, watching the room as if he is piecing together a puzzle.\\n\\nAmara is bright, confident and impossible to read. She looks like she already knows how this evening will end.\\n\\nKevin is the opposite of quiet. He has a joke ready before anyone finishes a sentence.',
      speaker: 'KEVIN',
      line: 'Ignore these two. Daniel is secretly judging the playlist and Amara thinks she is the main character.',
      next: 'Amara raises an eyebrow. “And you are clearly the comedian nobody booked.” Everyone laughs.'
    },
    {
      location: '9:12 PM · THE BALCONY',
      art: 'balcony',
      title: 'A moment to breathe',
      text: 'The party gets louder. You step onto the balcony for some air. The city glows below you.\\n\\nFor the first time tonight, you have a moment to think about the people you just met.',
      speaker: 'YOUR PHONE · MAYA',
      line: 'Soooo… I saw the introductions. Anyone catch your attention? 👀',
      next: 'You smile at the screen. You have to admit, you are curious.'
    }
  ];

  function storyScene(data, continueLabel) {
    chapterLabel.textContent = 'EPISODE 1 · THE INVITATION';
    shell(
      '<article class="story-card"><div class="scene-art ' + data.art + '"><span class="location">' + data.location + '</span></div>' +
      '<div class="story-content"><div class="eyebrow">HEARTLINES · EPISODE 1</div><h2 class="scene-title">' + data.title + '</h2>' +
      '<p class="narration">' + data.text.replace(/\n/g, '<br>') + '</p>' +
      (data.speaker ? '<div class="dialogue"><div class="speaker">' + data.speaker + '</div><p>' + data.line + '</p></div>' : '') +
      (data.next ? '<p class="muted" style="margin-top:16px">' + data.next + '</p>' : '') +
      button(continueLabel || 'CONTINUE →', 'next-scene', 'primary-button continue-button') +
      '</div></article>'
    );
  }

  function chooseInterest() {
    chapterLabel.textContent = 'YOUR FIRST CHOICE';
    shell(
      '<div class="eyebrow">9:18 PM · A message from Maya</div>' +
      '<h1 class="hero-title" style="font-size:39px">Who made you curious?</h1>' +
      '<p class="hero-sub">There is no right answer. Your first instinct will shape who gets to know you better.</p>' +
      '<div class="choice-list">' +
      '<button class="story-choice" data-interest="Daniel"><strong>Daniel</strong><br><span class="muted">The quiet one. You want to know what is going on in his mind.</span></button>' +
      '<button class="story-choice" data-interest="Amara"><strong>Amara</strong><br><span class="muted">Confident and mysterious. You like someone who keeps you guessing.</span></button>' +
      '<button class="story-choice" data-interest="Kevin"><strong>Kevin</strong><br><span class="muted">Funny and spontaneous. You could talk to him all night.</span></button>' +
      '<button class="story-choice" data-interest="Nobody"><strong>Nobody just yet</strong><br><span class="muted">You are not rushing anything. Let things happen naturally.</span></button>' +
      '</div><p class="small-note">This choice changes the next scene and the connection you begin to build.</p>'
    );
  }

  function chooseResponse() {
    const name = state.flags.interest;
    if (name === 'Nobody') {
      setScene('balcony-alone');
      return;
    }
    const responses = {
      Daniel: {
        title: 'A quieter conversation',
        text: 'You find Daniel near the bookshelf, away from the noise. He looks up, a little surprised that you came over.\\n\\nFor a moment neither of you speaks. Somehow, it is not awkward.',
        speaker: 'DANIEL',
        line: 'Most people come to parties to be noticed. You seem more interested in noticing things.'
      },
      Amara: {
        title: 'A little friendly competition',
        text: 'Amara is by the kitchen counter, telling a story that has everyone listening. When she sees you, she makes room beside her.\\n\\nHer smile says she has already thought of three questions to ask you.',
        speaker: 'AMARA',
        line: 'So, are you always this hard to read, or is tonight a special occasion?'
      },
      Kevin: {
        title: 'The easiest laugh',
        text: 'Kevin is attempting to rescue a dangerously leaning tower of paper cups. He sees you and grins.\\n\\n“Perfect timing,” he says, handing you the top cup.',
        speaker: 'KEVIN',
        line: 'I need a witness. This was a perfectly stable structure until gravity got involved.'
      }
    };
    const scene = responses[name] || responses.Daniel;
    storyScene({
      location: '9:24 PM · A CONVERSATION',
      art: 'balcony',
      title: scene.title,
      text: scene.text,
      speaker: scene.speaker,
      line: scene.line,
      next: 'The conversation is easier than you expected. You find yourself wishing the evening would last a little longer.'
    }, 'SEE WHAT HAPPENS →');
  }

  function nobodyScene() {
    storyScene({
      location: '9:24 PM · THE BALCONY',
      art: 'balcony',
      title: 'Taking your time',
      text: 'You decide not to pick anyone just yet. You came here to meet people, not to make promises to strangers.\\n\\nYou watch the city lights and enjoy a rare moment without expectations.',
      speaker: 'MAYA',
      line: 'Fair enough. The best stories do not need to be rushed.',
      next: 'But someone has noticed you keeping to yourself.'
    }, 'CONTINUE →');
  }

  function cliffhanger() {
    chapterLabel.textContent = 'END OF EPISODE 1';
    shell(
      '<article class="story-card"><div class="scene-art balcony"><span class="location">10:43 PM · BACK HOME</span></div>' +
      '<div class="story-content"><div class="eyebrow">EPISODE 1 · THE INVITATION</div><h2 class="scene-title">An unexpected message</h2>' +
      '<p class="narration">The party is winding down. You say goodbye to Maya and head home. The evening keeps replaying in your mind.\\n\\nJust as you reach your door, your phone lights up.</p>' +
      '<div class="message-wrap panel"><div class="phone-top"><div class="avatar-dot">?</div><div><strong>Unknown Number</strong><div class="muted" style="font-size:10px">New message · 10:43 PM</div></div></div>' +
      '<div class="message-bubble">I have been thinking about tonight. There is something Maya did not tell you…</div>' +
      '<div class="message-time">10:43 PM · Delivered</div></div><div class="ending-mark">♥</div>' +
      '<h2 style="font-family:\'Playfair Display\',serif;text-align:center">Who sent this message?</h2>' +
      '<p class="muted" style="text-align:center">Some meetings are accidents. Others are not.</p>' +
      '<div style="margin-top:20px">' + button('VIEW MY STORY SO FAR', 'recap') + '</div>' +
      '<div style="margin-top:10px">' + button('REPLAY EPISODE 1', 'replay', 'secondary-button') + '</div>' +
      '</div></article>'
    );
  }

  function relationshipBar() {
    return '<div class="relationship-strip">' +
      ['Daniel', 'Amara', 'Kevin'].map(name =>
        '<div class="relationship-chip"><strong>' + name + '</strong><small>' +
        (state.relationships[name] || 0) + ' connection</small><div class="meter"><span style="width:' +
        Math.min(100, Math.max(0, (state.relationships[name] || 0) * 10)) + '%"></span></div></div>'
      ).join('') +
      '</div>';
  }

  function recap() {
    chapterLabel.textContent = 'YOUR STORY SO FAR';
    const interest = state.flags.interest || 'Nobody';
    const heading = interest === 'Nobody' ? 'Taking it slow' : interest;
    const description = interest === 'Nobody'
      ? 'You chose to let connections happen naturally.'
      : 'You were curious about ' + esc(interest) + '. That first spark may become something more.';

    shell(
      '<div class="eyebrow">YOUR HEARTLINES PROFILE</div><h1 class="hero-title" style="font-size:40px">A night to remember.</h1>' +
      '<p class="hero-sub">' + esc(state.player.name) + ', your story has only just begun.</p>' +
      '<div class="panel"><div class="eyebrow">YOUR FIRST IMPRESSION</div><h2>' + heading + '</h2><p class="muted">' + description + '</p>' +
      relationshipBar() +
      '<div class="dialogue"><div class="speaker">THE MYSTERY</div><p>Someone has your number. Someone knows Maya. And someone has a secret.</p></div>' +
      '<p class="small-note">Your choices are saved on this device. Episode 2 will continue from this moment.</p>' +
      '<div style="margin-top:20px">' + button('REPLAY THE FIRST EPISODE', 'replay') + '</div></div>'
    );
  }

  function replay() {
    state = freshState();
    selectedGender = 'female';
    selectedPersonality = 'warm';
    save();
    render();
  }

  function render() {
    switch (state.scene) {
      case 'welcome': welcome(); break;
      case 'character': character(); break;
      case 'party': storyScene(scenes[state.step] || scenes[0]); break;
      case 'interest': chooseInterest(); break;
      case 'response': chooseResponse(); break;
      case 'balcony-alone': nobodyScene(); break;
      case 'cliffhanger': cliffhanger(); break;
      case 'recap': recap(); break;
      default: state.scene = 'welcome'; welcome();
    }
  }

  root.addEventListener('click', event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const genderButton = target.closest('[data-gender]');
    if (genderButton) {
      const nameInput = document.getElementById('player-name');
      if (nameInput) state.player.name = nameInput.value;
      selectedGender = genderButton.dataset.gender;
      render();
      return;
    }

    const personalityButton = target.closest('[data-personality]');
    if (personalityButton) {
      const nameInput = document.getElementById('player-name');
      if (nameInput) state.player.name = nameInput.value;
      selectedPersonality = personalityButton.dataset.personality;
      render();
      return;
    }

    const interestButton = target.closest('[data-interest]');
    if (interestButton) {
      const interest = interestButton.dataset.interest;
      state.flags.interest = interest;
      if (interest !== 'Nobody') {
        state.relationships[interest] = Math.min(10, (state.relationships[interest] || 0) + 2);
      }
      state.history.push({ choice: interest, at: Date.now() });
      setScene(interest === 'Nobody' ? 'balcony-alone' : 'response');
      return;
    }

    const actionButton = target.closest('[data-action]');
    if (!actionButton) return;

    switch (actionButton.dataset.action) {
      case 'character':
        setScene('character');
        break;
      case 'begin':
        begin();
        break;
      case 'next-scene':
        if (state.scene === 'response' || state.scene === 'balcony-alone') {
          setScene('cliffhanger');
        } else if (state.step < scenes.length - 1) {
          state.step += 1;
          save();
          render();
        } else {
          setScene('interest');
        }
        break;
      case 'recap':
        setScene('recap');
        break;
      case 'replay':
        replay();
        break;
    }
  });

  const soundToggle = document.getElementById('sound-toggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      soundOn = !soundOn;
      notify(soundOn ? 'Sound effects are coming in a future update.' : 'Sound is off.');
    });
  }

  render();
})();
