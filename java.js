
    // Formations & Positions (x%, y%) for FC Barcelona XI
    const formations = {
      '4-3-3': [
        { num: 1, name: 'Ter Stegen', x: 8, y: 50 },
        { num: 23, name: 'Koundé', x: 25, y: 16 },
        { num: 2, name: 'Cubarsí', x: 22, y: 38 },
        { num: 4, name: 'Araújo', x: 22, y: 62 },
        { num: 3, name: 'Balde', x: 25, y: 84 },
        { num: 21, name: 'De Jong', x: 44, y: 50 },
        { num: 8, name: 'Pedri', x: 52, y: 28 },
        { num: 20, name: 'Dani Olmo', x: 52, y: 72 },
        { num: 19, name: 'L. Yamal', x: 76, y: 18 },
        { num: 9, name: 'Lewandowski', x: 84, y: 50 },
        { num: 11, name: 'Raphinha', x: 76, y: 82 }
      ],
      '4-4-2': [
        { num: 1, name: 'Ter Stegen', x: 8, y: 50 },
        { num: 23, name: 'Koundé', x: 25, y: 16 },
        { num: 2, name: 'Cubarsí', x: 22, y: 38 },
        { num: 4, name: 'Araújo', x: 22, y: 62 },
        { num: 3, name: 'Balde', x: 25, y: 84 },
        { num: 19, name: 'L. Yamal', x: 52, y: 15 },
        { num: 21, name: 'De Jong', x: 48, y: 38 },
        { num: 8, name: 'Pedri', x: 48, y: 62 },
        { num: 11, name: 'Raphinha', x: 52, y: 85 },
        { num: 20, name: 'Dani Olmo', x: 78, y: 36 },
        { num: 9, name: 'Lewandowski', x: 82, y: 64 }
      ],
      '3-5-2': [
        { num: 1, name: 'Ter Stegen', x: 8, y: 50 },
        { num: 23, name: 'Koundé', x: 24, y: 24 },
        { num: 2, name: 'Cubarsí', x: 21, y: 50 },
        { num: 4, name: 'Araújo', x: 24, y: 76 },
        { num: 19, name: 'L. Yamal', x: 52, y: 12 },
        { num: 8, name: 'Pedri', x: 46, y: 33 },
        { num: 21, name: 'De Jong', x: 42, y: 50 },
        { num: 20, name: 'Dani Olmo', x: 54, y: 67 },
        { num: 3, name: 'Balde', x: 52, y: 88 },
        { num: 11, name: 'Raphinha', x: 80, y: 35 },
        { num: 9, name: 'Lewandowski', x: 82, y: 65 }
      ]
    };

    // Match Moments (Interactive Scenarios)
    const scenarios = [
      {
        minute: "18'",
        title: "Une première ouverture !",
        desc: "Pedri trouve un espace entre Tchouaméni et Valverde. Le bloc de José Mourinho recule. Comment exploiter cette situation ?",
        choices: [
          {
            key: "A",
            title: "Combiner avec Lamine Yamal",
            sub: "Fixer Mendy et repiquer pied gauche",
            result: "⚽ BUT DU BARÇA (18') ! Lamine Yamal fixe Ferland Mendy, repique sur son pied gauche et enroule dans la lucarne de Courtois !",
            barcaGoal: 1, realGoal: 0, atk: +10, def: 0, nrg: -6, poss: +4, rating: +15
          },
          {
            key: "B",
            title: "Centrer fort pour Lewandowski",
            sub: "Chercher le duel aérien face à Rüdiger",
            result: "🧤 Arrêt réflexe de Thibaut Courtois sur une tête puissante de Robert Lewandowski !",
            barcaGoal: 0, realGoal: 0, atk: +5, def: 0, nrg: -5, poss: +2, rating: +8
          },
          {
            key: "C",
            title: "Frappe lointaine de Dani Olmo",
            sub: "Tenter sa chance à l'entrée de la surface",
            result: "💥 La frappe de Dani Olmo frôle le poteau droit du Real Madrid !",
            barcaGoal: 0, realGoal: 0, atk: +4, def: 0, nrg: -4, poss: +1, rating: +6
          }
        ]
      },
      {
        minute: "42'",
        title: "Danger avant la pause",
        desc: "José Mourinho lance un contre éclair : Bellingham lance Vinícius Jr et Mbappé dans le dos de la défense haute de Flick !",
        choices: [
          {
            key: "A",
            title: "Piège du hors-jeu (Consigne Flick)",
            sub: "Alignement parfait de Cubarsí et Araújo",
            result: "🚩 Hors-jeu millimétré de Kylian Mbappé ! L'alignement demandé par Hansi Flick fonctionne à la perfection.",
            barcaGoal: 0, realGoal: 0, atk: 0, def: +12, nrg: -5, poss: +2, rating: +16
          },
          {
            key: "B",
            title: "Repli défensif d'urgence",
            sub: "Frenkie de Jong coupe la ligne de passe",
            result: "🛡️ Tacle salvateur de Ronald Araújo devant Vinícius Jr dans la surface !",
            barcaGoal: 0, realGoal: 0, atk: -2, def: +8, nrg: -10, poss: -3, rating: +10
          },
          {
            key: "C",
            title: "Contre-pressing immédiat",
            sub: "Prendre le risque de laisser des espaces",
            result: "⚽ BUT DU REAL MADRID (42') ! Mbappé échappe au marquage et égalise d'un tir croisé. Mourinho exulte sur le banc !",
            barcaGoal: 0, realGoal: 1, atk: +3, def: -10, nrg: -12, poss: -4, rating: -8
          }
        ]
      },
      {
        minute: "68'",
        title: "Le banc peut changer le match",
        desc: "Mourinho renforce son milieu avec Camavinga. L'intensité physique monte. Quel coaching pour Hansi Flick ?",
        choices: [
          {
            key: "A",
            title: "Faire entrer Gavi & Fermín López",
            sub: "Injecter de l'agressivité au pressing",
            result: "🔥 L'entrée de Gavi étouffe le milieu madrilène. Le Barça récupère le ballon 30 mètres plus haut !",
            barcaGoal: 0, realGoal: 0, atk: +6, def: +6, nrg: +14, poss: +5, rating: +14
          },
          {
            key: "B",
            title: "Permuter Raphinha et Yamal",
            sub: "Désorienter Carvajal et Rüdiger",
            result: "⚡ Raphinha accélère côté droit et provoque un coup franc dangereux à l'entrée de la surface.",
            barcaGoal: 0, realGoal: 0, atk: +9, def: 0, nrg: -4, poss: +3, rating: +11
          }
        ]
      },
      {
        minute: "86'",
        title: "Le dernier choix du coach",
        desc: "Fin de match irrespirable dans ce Clásico. Hansi Flick doit donner sa dernière instruction.",
        choices: [
          {
            key: "A",
            title: "Tout pour l'attaque !",
            sub: "Projeter Pedri et Koundé dans la surface",
            result: "⚽ GOALAZO (88') ! Sur un centre de Koundé, Raphinha surgit au second poteau et crucifie le Real Madrid !",
            barcaGoal: 1, realGoal: 0, atk: +12, def: -5, nrg: -10, poss: +4, rating: +20
          },
          {
            key: "B",
            title: "Confisquer le ballon",
            sub: "Faire tourner avec Pedri et De Jong",
            result: "🧠 Maîtrise totale du FC Barcelone dans les dernières minutes. Le Real de Mourinho ne touche plus le ballon.",
            barcaGoal: 0, realGoal: 0, atk: 0, def: +10, nrg: -4, poss: +8, rating: +12
          }
        ]
      }
    ];

    let state = {
      formation: '4-3-3',
      style: 'possession',
      barcaScore: 0,
      realScore: 0,
      step: 0,
      events: 0,
      stats: { atk: 78, def: 68, nrg: 92, poss: 64 },
      coachScore: 45
    };

    // Render Players on Pitch
    function renderPitch() {
      const container = document.getElementById('pitchContainer');
      container.querySelectorAll('.player-node').forEach(el => el.remove());

      formations[state.formation].forEach(player => {
        const node = document.createElement('div');
        node.className = 'player-node';
        node.style.left = player.x + '%';
        node.style.top = player.y + '%';
        node.innerHTML = `
          <div class="player-badge">${player.num}</div>
          <span class="player-name">${player.name}</span>
        `;
        container.appendChild(node);
      });
    }

    function setFormation(form, btn) {
      state.formation = form;
      document.querySelectorAll('.formation-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('activeFormationBadge').textContent = form;

      if (form === '4-3-3') updateStats(2, 0, 0, 2);
      if (form === '4-4-2') updateStats(0, 4, 2, -2);
      if (form === '3-5-2') updateStats(4, -3, -2, 4);

      renderPitch();
    }

    function setStyle(style, card) {
      state.style = style;
      document.querySelectorAll('#styleOptions .option-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      if (style === 'possession') updateStats(0, 2, 2, 5);
      if (style === 'pressing') updateStats(5, 3, -6, 2);
      if (style === 'vertical') updateStats(7, -2, -2, -4);
    }

    function updateStats(atk, def, nrg, poss) {
      state.stats.atk = Math.min(100, Math.max(30, state.stats.atk + atk));
      state.stats.def = Math.min(100, Math.max(30, state.stats.def + def));
      state.stats.nrg = Math.min(100, Math.max(20, state.stats.nrg + nrg));
      state.stats.poss = Math.min(82, Math.max(35, state.stats.poss + poss));

      document.getElementById('statAttackVal').textContent = state.stats.atk;
      document.getElementById('statAttackBar').style.width = state.stats.atk + '%';

      document.getElementById('statDefenseVal').textContent = state.stats.def;
      document.getElementById('statDefenseBar').style.width = state.stats.def + '%';

      document.getElementById('statEnergyVal').textContent = state.stats.nrg;
      document.getElementById('statEnergyBar').style.width = state.stats.nrg + '%';

      document.getElementById('statPossVal').textContent = state.stats.poss + '%';
      document.getElementById('statPossBar').style.width = state.stats.poss + '%';
    }

    function addCommentary(title, text) {
      state.events++;
      document.getElementById('eventCountBadge').textContent = state.events + (state.events > 1 ? ' événements' : ' événement');
      const feed = document.getElementById('commentaryFeed');
      const item = document.createElement('div');
      item.className = 'feed-item';
      item.innerHTML = `
        <div class="fw-bold small text-white">${title}</div>
        <div class="small text-secondary">${text}</div>
      `;
      feed.prepend(item);
    }

    function startMatch() {
      document.getElementById('preMatchControls').classList.add('d-none');
      document.getElementById('inMatchControls').classList.remove('d-none');
      document.getElementById('matchStatusText').textContent = 'En Direct';
      document.getElementById('scoreSubText').textContent = '1ère période';
      addCommentary(`⚡ Coup d'envoi !`, `Hansi Flick lance le Barça en ${state.formation} face au Real Madrid de José Mourinho.`);
      renderScenario();
    }

    function renderScenario() {
      const container = document.getElementById('inMatchControls');
      if (state.step >= scenarios.length) {
        finishMatch();
        return;
      }

      const sc = scenarios[state.step];
      document.getElementById('matchMinute').textContent = sc.minute;
      document.getElementById('phaseBadge').textContent = `Moment ${state.step + 1}/${scenarios.length}`;
      document.getElementById('commandTitle').innerHTML = `<span style="color: var(--accent-lime);">${sc.minute}</span> · ${sc.title}`;
      document.getElementById('commandSubtitle').textContent = sc.desc;

      container.innerHTML = `
        <div class="d-flex flex-column gap-2">
          ${sc.choices.map((c, idx) => `
            <div class="option-card" onclick="makeChoice(${idx})">
              <div class="option-key">${c.key}</div>
              <div>
                <div class="fw-bold small">${c.title}</div>
                <div class="text-secondary" style="font-size: 0.75rem;">${c.sub}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function makeChoice(choiceIdx) {
      const sc = scenarios[state.step];
      const choice = sc.choices[choiceIdx];

      state.barcaScore += choice.barcaGoal;
      state.realScore += choice.realGoal;
      state.coachScore = Math.min(100, Math.max(40, state.coachScore + choice.rating));

      document.getElementById('scoreDisplay').textContent = `${state.barcaScore} : ${state.realScore}`;
      updateStats(choice.atk, choice.def, choice.nrg, choice.poss);
      addCommentary(`${sc.minute} — ${choice.title}`, choice.result);

      state.step++;
      renderScenario();
    }

    function finishMatch() {
      document.getElementById('matchMinute').textContent = "90'";
      document.getElementById('matchStatusText').textContent = "Terminé";
      document.getElementById('scoreSubText').textContent = "Score Final";
      document.getElementById('phaseBadge').textContent = state.barcaScore > state.realScore ? "🏆 Victoire" : "Fin du match";

      const won = state.barcaScore > state.realScore;
      const draw = state.barcaScore === state.realScore;
      const verdict = won
        ? "Hansi Flick surclasse José Mourinho !"
        : draw
          ? "Match nul tactique au sommet."
          : "Le réalisme de José Mourinho a frappé.";

      document.getElementById('commandTitle').textContent = verdict;
      document.getElementById('commandSubtitle').textContent = `FC Barcelone ${state.barcaScore} — ${state.realScore} Real Madrid`;

      document.getElementById('inMatchControls').innerHTML = `
        <div class="p-3 rounded-3 mb-3 d-flex justify-content-between align-items-center" style="background: var(--bg-card-inner); border: 1px solid var(--border-subtle);">
          <span class="panel-kicker">Note de l'entraîneur (Flick)</span>
          <span class="h4 fw-black mb-0" style="color: var(--accent-lime);">${state.coachScore}/100</span>
        </div>
        <button class="btn-kickoff" onclick="location.reload()">↻ Rejouer El Clásico</button>
      `;

      addCommentary("🏁 Coup de sifflet final !", `Score final : FC Barcelone ${state.barcaScore} - ${state.realScore} Real Madrid.`);
    }

    // Initial Pitch Render
    renderPitch();