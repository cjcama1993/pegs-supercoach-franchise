(() => {
  'use strict';

  const D = window.LEAGUE_DATA;
  const CONFIG = window.PEGS_CONFIG || {};
  const main = document.getElementById('main-content');
  const toastEl = document.getElementById('toast');
  const commissionerDialog = document.getElementById('commissioner-dialog');
  const commissionerContent = document.getElementById('commissioner-content');
  const teamDialog = document.getElementById('team-dialog');
  const teamLoginContent = document.getElementById('team-login-content');
  const accessGate = document.getElementById('access-gate');
  const accessLoginForm = document.getElementById('access-login-form');
  const accessTeamSelect = document.getElementById('access-team-select');
  const accessPasswordInput = document.getElementById('access-team-password');
  const accessRememberInput = document.getElementById('access-remember-password');
  const accessLoginButton = document.getElementById('access-login-submit');
  const accessStatus = document.getElementById('access-login-status');
  const accessAuthStage = document.getElementById('access-auth-stage');
  const accessAuthSteps = [1,2,3].map(n=>document.getElementById(`access-auth-step-${n}`));
  const entryTransition = document.getElementById('entry-transition');
  const entrySentinel = document.getElementById('entry-animation-sentinel');
  const teamMap = Object.fromEntries(D.teams.map(t => [t.key, t]));
  const ownerToKey = Object.fromEntries(D.teams.map(t => [t.owner.toUpperCase(), t.key]));
  const OVERRIDE_KEY = 'pegs-score-overrides-v6';
  const SELECTION_OVERRIDE_KEY = 'pegs-selection-overrides-v6';
  const STAGED_DRAFT_KEY = 'pegs-staged-draft-v6';
  const COMM_PIN_KEY = 'pegs-commissioner-pin-v6';
  const COMM_SESSION_KEY = 'pegs-commissioner-session-v6';
  const COMM_ACTIONS_KEY = 'pegs-commissioner-actions-v6';
  const DRAFT_STATE_KEY = 'pegs-draft-state-v6';
  const PROPOSALS_KEY = 'pegs-proposals-v6';
  const BACKEND_TOKEN_KEY = 'pegs-supabase-token-v6';
  const BACKEND_REFRESH_KEY = 'pegs-supabase-refresh-v14';
  const IDENTITY_KEY = 'pegs-identity-v14';
  const REMEMBERED_TEAM_LOGIN_KEY = 'pegs-remembered-team-login-v145';
  const COMM_BACKEND_TOKEN_KEY = 'pegs-commissioner-supabase-token-v14q';
  const COMM_BACKEND_REFRESH_KEY = 'pegs-commissioner-supabase-refresh-v14q';
  const DRAFT_POOL_KEY = 'pegs-draft-pool-v14';
  const PLAYER_MASTER_KEY = 'pegs-player-master-v1482';
  const SEASON_SETUP_KEY = 'pegs-season-setup-v6';
  const SEASON_RESULTS_KEY = 'pegs-season-results-v6';
  const LIVE_FEED_KEY = 'pegs-live-feed-v6';
  const OPENING_BANK_KEY = 'pegs-opening-bank-v6';
  const PROPOSAL_WINDOWS_KEY = 'pegs-proposal-windows-v8';
  const SCORING_SNAPSHOTS_KEY = 'pegs-scoring-snapshots-v10';
  const FIGUREHEAD_OVERRIDE_KEY = 'pegs-figurehead-overrides-v11';
  const TRANSACTION_REVERSALS_KEY = 'pegs-transaction-reversals-v14o';
  const LEGACY_TRANSACTION_META = {"legacy|2026-07-15T22:45:11|Rookie swap|FENNER|Isaac Cumming → Field; Jeremy Cameron → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-07-15T22:45:11","team":"FENNER","detail":"Isaac Cumming → Field; Jeremy Cameron → Interchange","players":["Isaac Cumming","Jeremy Cameron"],"inverse":{"kind":"UNDO_SWAP","team":"FENNER","playerIn":"Isaac Cumming","playerOut":"Jeremy Cameron"}},"legacy|2026-06-06T22:45:11|Rookie swap|SCHULZ|Toby Nankervis → Field":{"source":"legacy","type":"Rookie swap","timestamp":"2026-06-06T22:45:11","team":"SCHULZ","detail":"Toby Nankervis → Field","players":["Toby Nankervis"],"inverse":{"kind":"UNDO_SWAP","team":"SCHULZ","playerIn":"Toby Nankervis","playerOut":""}},"legacy|2026-06-02T22:45:11|Rookie swap|FENNER|Logan Morris → Field; Isaac Cumming → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-06-02T22:45:11","team":"FENNER","detail":"Logan Morris → Field; Isaac Cumming → Interchange","players":["Logan Morris","Isaac Cumming"],"inverse":{"kind":"UNDO_SWAP","team":"FENNER","playerIn":"Logan Morris","playerOut":"Isaac Cumming"}},"legacy|2026-05-27T22:45:11.010000|Rookie swap|PAT|Changkuoth Jiath → Field; Matt Carroll → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-05-27T22:45:11.010000","team":"PAT","detail":"Changkuoth Jiath → Field; Matt Carroll → Interchange","players":["Changkuoth Jiath","Matt Carroll"],"inverse":{"kind":"UNDO_SWAP","team":"PAT","playerIn":"Changkuoth Jiath","playerOut":"Matt Carroll"}},"legacy|2026-05-27T22:32:24|Drafted|KARIKAS|Pick 67: Jackson Macrae (MID) · $420,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:32:24","team":"KARIKAS","detail":"Pick 67: Jackson Macrae (MID) · $420,600","players":["Jackson Macrae"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Jackson Macrae"},"pick":67,"draftType":"Mid-Season"},"legacy|2026-05-27T22:31:24|Drafted|SEMINI|Pick 60: Conor McKenna (FWD) · $214,900":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:31:24","team":"SEMINI","detail":"Pick 60: Conor McKenna (FWD) · $214,900","players":["Conor McKenna"],"inverse":{"kind":"REMOVE_PLAYER","team":"SEMINI","player":"Conor McKenna"},"pick":60,"draftType":"Mid-Season"},"legacy|2026-05-27T22:24:23.932000|Drafted|SCHULZ|Pick 56: Campbell Lake (FWD) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:24:23.932000","team":"SCHULZ","detail":"Pick 56: Campbell Lake (FWD) · $99,100","players":["Campbell Lake"],"inverse":{"kind":"REMOVE_PLAYER","team":"SCHULZ","player":"Campbell Lake"},"pick":56,"draftType":"Mid-Season"},"legacy|2026-05-27T22:22:26.855000|Drafted|KARIKAS|Pick 55: Will Hayward (FWD) · $381,400":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:22:26.855000","team":"KARIKAS","detail":"Pick 55: Will Hayward (FWD) · $381,400","players":["Will Hayward"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Will Hayward"},"pick":55,"draftType":"Mid-Season"},"legacy|2026-05-27T22:14:47.303000|Drafted|TOM|Pick 51: Jake Waterman (FWD) · $383,700":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:14:47.303000","team":"TOM","detail":"Pick 51: Jake Waterman (FWD) · $383,700","players":["Jake Waterman"],"inverse":{"kind":"REMOVE_PLAYER","team":"TOM","player":"Jake Waterman"},"pick":51,"draftType":"Mid-Season"},"legacy|2026-05-27T22:12:01.787000|Drafted|CAMA|Pick 50: Joshua Kelly (MID) · $477,400":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:12:01.787000","team":"CAMA","detail":"Pick 50: Joshua Kelly (MID) · $477,400","players":["Joshua Kelly"],"inverse":{"kind":"REMOVE_PLAYER","team":"CAMA","player":"Joshua Kelly"},"pick":50,"draftType":"Mid-Season"},"legacy|2026-05-27T22:10:43.649000|Drafted|DARCY|Pick 49: Oliver Hannaford (FWD) · $131,900":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:10:43.649000","team":"DARCY","detail":"Pick 49: Oliver Hannaford (FWD) · $131,900","players":["Oliver Hannaford"],"inverse":{"kind":"REMOVE_PLAYER","team":"DARCY","player":"Oliver Hannaford"},"pick":49,"draftType":"Mid-Season"},"legacy|2026-05-27T22:07:31.805000|Drafted|SEMINI|Pick 48: Conor Stone (DEF) · $235,200":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:07:31.805000","team":"SEMINI","detail":"Pick 48: Conor Stone (DEF) · $235,200","players":["Conor Stone"],"inverse":{"kind":"REMOVE_PLAYER","team":"SEMINI","player":"Conor Stone"},"pick":48,"draftType":"Mid-Season"},"legacy|2026-05-27T22:03:02.501000|Drafted|MARCUS|Pick 45: Oliver Greeves (MID) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T22:03:02.501000","team":"MARCUS","detail":"Pick 45: Oliver Greeves (MID) · $99,100","players":["Oliver Greeves"],"inverse":{"kind":"REMOVE_PLAYER","team":"MARCUS","player":"Oliver Greeves"},"pick":45,"draftType":"Mid-Season"},"legacy|2026-05-27T21:59:26.265000|Drafted|SCHULZ|Pick 44: Jayden Laverde (DEF) · $376,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:59:26.265000","team":"SCHULZ","detail":"Pick 44: Jayden Laverde (DEF) · $376,600","players":["Jayden Laverde"],"inverse":{"kind":"REMOVE_PLAYER","team":"SCHULZ","player":"Jayden Laverde"},"pick":44,"draftType":"Mid-Season"},"legacy|2026-05-27T21:58:14.024000|Drafted|KARIKAS|Pick 43: Elliot Yeo (FWD) · $426,300":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:58:14.024000","team":"KARIKAS","detail":"Pick 43: Elliot Yeo (FWD) · $426,300","players":["Elliot Yeo"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Elliot Yeo"},"pick":43,"draftType":"Mid-Season"},"legacy|2026-05-27T21:55:15.042000|Drafted|BRETT|Pick 42: Mitch Podhajski (FWD) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:55:15.042000","team":"BRETT","detail":"Pick 42: Mitch Podhajski (FWD) · $99,100","players":["Mitch Podhajski"],"inverse":{"kind":"REMOVE_PLAYER","team":"BRETT","player":"Mitch Podhajski"},"pick":42,"draftType":"Mid-Season"},"legacy|2026-05-27T21:51:53.188000|Drafted|PETO|Pick 40: Adam Treloar (MID) · $311,700":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:51:53.188000","team":"PETO","detail":"Pick 40: Adam Treloar (MID) · $311,700","players":["Adam Treloar"],"inverse":{"kind":"REMOVE_PLAYER","team":"PETO","player":"Adam Treloar"},"pick":40,"draftType":"Mid-Season"},"legacy|2026-05-27T21:43:56.739000|Drafted|TOM|Pick 39: Xavier Bamert (MID) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:43:56.739000","team":"TOM","detail":"Pick 39: Xavier Bamert (MID) · $99,100","players":["Xavier Bamert"],"inverse":{"kind":"REMOVE_PLAYER","team":"TOM","player":"Xavier Bamert"},"pick":39,"draftType":"Mid-Season"},"legacy|2026-05-27T21:42:29.942000|Drafted|CAMA|Pick 38: Koltyn Tholstrup (FWD) · $346,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:42:29.942000","team":"CAMA","detail":"Pick 38: Koltyn Tholstrup (FWD) · $346,600","players":["Koltyn Tholstrup"],"inverse":{"kind":"REMOVE_PLAYER","team":"CAMA","player":"Koltyn Tholstrup"},"pick":38,"draftType":"Mid-Season"},"legacy|2026-05-27T21:40:04.049000|Drafted|DARCY|Pick 37: Jack Ough (MID) · $119,900":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:40:04.049000","team":"DARCY","detail":"Pick 37: Jack Ough (MID) · $119,900","players":["Jack Ough"],"inverse":{"kind":"REMOVE_PLAYER","team":"DARCY","player":"Jack Ough"},"pick":37,"draftType":"Mid-Season"},"legacy|2026-05-27T21:38:45.781000|Drafted|SEMINI|Pick 36: Aliir Aliir (DEF) · $428,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:38:45.781000","team":"SEMINI","detail":"Pick 36: Aliir Aliir (DEF) · $428,600","players":["Aliir Aliir"],"inverse":{"kind":"REMOVE_PLAYER","team":"SEMINI","player":"Aliir Aliir"},"pick":36,"draftType":"Mid-Season"},"legacy|2026-05-27T21:37:31.184000|Drafted|PAT|Pick 35: James Rowbottom (MID) · $316,500":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:37:31.184000","team":"PAT","detail":"Pick 35: James Rowbottom (MID) · $316,500","players":["James Rowbottom"],"inverse":{"kind":"REMOVE_PLAYER","team":"PAT","player":"James Rowbottom"},"pick":35,"draftType":"Mid-Season"},"legacy|2026-05-27T21:34:09.455000|Drafted|MARCUS|Pick 33: Nic Newman (DEF) · $438,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:34:09.455000","team":"MARCUS","detail":"Pick 33: Nic Newman (DEF) · $438,100","players":["Nic Newman"],"inverse":{"kind":"REMOVE_PLAYER","team":"MARCUS","player":"Nic Newman"},"pick":33,"draftType":"Mid-Season"},"legacy|2026-05-27T21:33:14.644000|Drafted|SCHULZ|Pick 32: Thomas Liberatore (MID) · $562,800":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:33:14.644000","team":"SCHULZ","detail":"Pick 32: Thomas Liberatore (MID) · $562,800","players":["Thomas Liberatore"],"inverse":{"kind":"REMOVE_PLAYER","team":"SCHULZ","player":"Thomas Liberatore"},"pick":32,"draftType":"Mid-Season"},"legacy|2026-05-27T21:30:21.861000|Drafted|KARIKAS|Pick 31: Mitchell Edwards (RUC) · $223,700":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:30:21.861000","team":"KARIKAS","detail":"Pick 31: Mitchell Edwards (RUC) · $223,700","players":["Mitchell Edwards"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Mitchell Edwards"},"pick":31,"draftType":"Mid-Season"},"legacy|2026-05-27T21:28:35.793000|Drafted|BRETT|Pick 30: Oliver Francou (MID) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:28:35.793000","team":"BRETT","detail":"Pick 30: Oliver Francou (MID) · $99,100","players":["Oliver Francou"],"inverse":{"kind":"REMOVE_PLAYER","team":"BRETT","player":"Oliver Francou"},"pick":30,"draftType":"Mid-Season"},"legacy|2026-05-27T21:19:19.849000|Drafted|PETO|Pick 28: Cody Weightman (FWD) · $226,700":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:19:19.849000","team":"PETO","detail":"Pick 28: Cody Weightman (FWD) · $226,700","players":["Cody Weightman"],"inverse":{"kind":"REMOVE_PLAYER","team":"PETO","player":"Cody Weightman"},"pick":28,"draftType":"Mid-Season"},"legacy|2026-05-27T21:17:25.440000|Drafted|TOM|Pick 27: Karl Worner (DEF) · $403,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:17:25.440000","team":"TOM","detail":"Pick 27: Karl Worner (DEF) · $403,600","players":["Karl Worner"],"inverse":{"kind":"REMOVE_PLAYER","team":"TOM","player":"Karl Worner"},"pick":27,"draftType":"Mid-Season"},"legacy|2026-05-27T21:14:54.054000|Drafted|CAMA|Pick 26: Elijah Tsatas (MID) · $272,300":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:14:54.054000","team":"CAMA","detail":"Pick 26: Elijah Tsatas (MID) · $272,300","players":["Elijah Tsatas"],"inverse":{"kind":"REMOVE_PLAYER","team":"CAMA","player":"Elijah Tsatas"},"pick":26,"draftType":"Mid-Season"},"legacy|2026-05-27T21:13:49.577000|Drafted|DARCY|Pick 25: Seth Campbell (FWD) · $395,000":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:13:49.577000","team":"DARCY","detail":"Pick 25: Seth Campbell (FWD) · $395,000","players":["Seth Campbell"],"inverse":{"kind":"REMOVE_PLAYER","team":"DARCY","player":"Seth Campbell"},"pick":25,"draftType":"Mid-Season"},"legacy|2026-05-27T21:11:32.727000|Drafted|SEMINI|Pick 24: Bradley Hill (MID) · $431,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:11:32.727000","team":"SEMINI","detail":"Pick 24: Bradley Hill (MID) · $431,100","players":["Bradley Hill"],"inverse":{"kind":"REMOVE_PLAYER","team":"SEMINI","player":"Bradley Hill"},"pick":24,"draftType":"Mid-Season"},"legacy|2026-05-27T21:09:18.699000|Drafted|PAT|Pick 23: Adam Saad (DEF) · $420,200":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:09:18.699000","team":"PAT","detail":"Pick 23: Adam Saad (DEF) · $420,200","players":["Adam Saad"],"inverse":{"kind":"REMOVE_PLAYER","team":"PAT","player":"Adam Saad"},"pick":23,"draftType":"Mid-Season"},"legacy|2026-05-27T21:05:25.386000|Drafted|MARCUS|Pick 22: Daniel Turner (DEF) · $399,000":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:05:25.386000","team":"MARCUS","detail":"Pick 22: Daniel Turner (DEF) · $399,000","players":["Daniel Turner"],"inverse":{"kind":"REMOVE_PLAYER","team":"MARCUS","player":"Daniel Turner"},"pick":22,"draftType":"Mid-Season"},"legacy|2026-05-27T21:03:27.647000|Drafted|FENNER|Pick 21: Arthur Jones (MID) · $236,200":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T21:03:27.647000","team":"FENNER","detail":"Pick 21: Arthur Jones (MID) · $236,200","players":["Arthur Jones"],"inverse":{"kind":"REMOVE_PLAYER","team":"FENNER","player":"Arthur Jones"},"pick":21,"draftType":"Mid-Season"},"legacy|2026-05-27T20:57:52.201000|Drafted|SCHULZ|Pick 20: Joel Fitzgerald (MID) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:57:52.201000","team":"SCHULZ","detail":"Pick 20: Joel Fitzgerald (MID) · $99,100","players":["Joel Fitzgerald"],"inverse":{"kind":"REMOVE_PLAYER","team":"SCHULZ","player":"Joel Fitzgerald"},"pick":20,"draftType":"Mid-Season"},"legacy|2026-05-27T20:52:47.536000|Drafted|KARIKAS|Pick 19: Phoenix Gothard (FWD) · $324,900":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:52:47.536000","team":"KARIKAS","detail":"Pick 19: Phoenix Gothard (FWD) · $324,900","players":["Phoenix Gothard"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Phoenix Gothard"},"pick":19,"draftType":"Mid-Season"},"legacy|2026-05-27T20:51:37.143000|Drafted|BRETT|Pick 18: Ben Miller (DEF) · $399,500":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:51:37.143000","team":"BRETT","detail":"Pick 18: Ben Miller (DEF) · $399,500","players":["Ben Miller"],"inverse":{"kind":"REMOVE_PLAYER","team":"BRETT","player":"Ben Miller"},"pick":18,"draftType":"Mid-Season"},"legacy|2026-05-27T20:46:16.190000|Drafted|PETO|Pick 16: Jaxon Artemis (DEF) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:46:16.190000","team":"PETO","detail":"Pick 16: Jaxon Artemis (DEF) · $99,100","players":["Jaxon Artemis"],"inverse":{"kind":"REMOVE_PLAYER","team":"PETO","player":"Jaxon Artemis"},"pick":16,"draftType":"Mid-Season"},"legacy|2026-05-27T20:43:32.612000|Drafted|TOM|Pick 15: Jack Ison (MID) · $113,500":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:43:32.612000","team":"TOM","detail":"Pick 15: Jack Ison (MID) · $113,500","players":["Jack Ison"],"inverse":{"kind":"REMOVE_PLAYER","team":"TOM","player":"Jack Ison"},"pick":15,"draftType":"Mid-Season"},"legacy|2026-05-27T20:42:21.509000|Drafted|PAT|Pick 14: Kade Chandler (FWD) · $428,200":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:42:21.509000","team":"PAT","detail":"Pick 14: Kade Chandler (FWD) · $428,200","players":["Kade Chandler"],"inverse":{"kind":"REMOVE_PLAYER","team":"PAT","player":"Kade Chandler"},"pick":14,"draftType":"Mid-Season"},"legacy|2026-05-27T20:38:15.892000|Drafted|DARCY|Pick 13: Charlie Banfield (FWD) · $113,500":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:38:15.892000","team":"DARCY","detail":"Pick 13: Charlie Banfield (FWD) · $113,500","players":["Charlie Banfield"],"inverse":{"kind":"REMOVE_PLAYER","team":"DARCY","player":"Charlie Banfield"},"pick":13,"draftType":"Mid-Season"},"legacy|2026-05-27T20:36:24.513000|Drafted|SEMINI|Pick 12: Brayden Maynard (DEF) · $427,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:36:24.513000","team":"SEMINI","detail":"Pick 12: Brayden Maynard (DEF) · $427,600","players":["Brayden Maynard"],"inverse":{"kind":"REMOVE_PLAYER","team":"SEMINI","player":"Brayden Maynard"},"pick":12,"draftType":"Mid-Season"},"legacy|2026-05-27T20:34:11.465000|Drafted|PAT|Pick 11: Marc Pittonet (RUC) · $349,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:34:11.465000","team":"PAT","detail":"Pick 11: Marc Pittonet (RUC) · $349,100","players":["Marc Pittonet"],"inverse":{"kind":"REMOVE_PLAYER","team":"PAT","player":"Marc Pittonet"},"pick":11,"draftType":"Mid-Season"},"legacy|2026-05-27T20:29:47.651000|Drafted|MARCUS|Pick 10: Tom Sparrow (FWD) · $468,600":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:29:47.651000","team":"MARCUS","detail":"Pick 10: Tom Sparrow (FWD) · $468,600","players":["Tom Sparrow"],"inverse":{"kind":"REMOVE_PLAYER","team":"MARCUS","player":"Tom Sparrow"},"pick":10,"draftType":"Mid-Season"},"legacy|2026-05-27T20:27:36.510000|Drafted|CAMA|Pick 9: Harvey Thomas (FWD) · $402,000":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:27:36.510000","team":"CAMA","detail":"Pick 9: Harvey Thomas (FWD) · $402,000","players":["Harvey Thomas"],"inverse":{"kind":"REMOVE_PLAYER","team":"CAMA","player":"Harvey Thomas"},"pick":9,"draftType":"Mid-Season"},"legacy|2026-05-27T20:12:29.748000|Drafted|SCHULZ|Pick 8: Marcus Herbert (MID) · $99,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:12:29.748000","team":"SCHULZ","detail":"Pick 8: Marcus Herbert (MID) · $99,100","players":["Marcus Herbert"],"inverse":{"kind":"REMOVE_PLAYER","team":"SCHULZ","player":"Marcus Herbert"},"pick":8,"draftType":"Mid-Season"},"legacy|2026-05-27T20:06:19.753000|Drafted|KARIKAS|Pick 7: Riley Bice (DEF) · $392,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:06:19.753000","team":"KARIKAS","detail":"Pick 7: Riley Bice (DEF) · $392,100","players":["Riley Bice"],"inverse":{"kind":"REMOVE_PLAYER","team":"KARIKAS","player":"Riley Bice"},"pick":7,"draftType":"Mid-Season"},"legacy|2026-05-27T20:03:54.403000|Drafted|BRETT|Pick 6: Tim Kelly (FWD) · $449,000":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:03:54.403000","team":"BRETT","detail":"Pick 6: Tim Kelly (FWD) · $449,000","players":["Tim Kelly"],"inverse":{"kind":"REMOVE_PLAYER","team":"BRETT","player":"Tim Kelly"},"pick":6,"draftType":"Mid-Season"},"legacy|2026-05-27T20:01:53.010000|Drafted|JAYDEN|Pick 5: Jordon Sweet (RUC) · $456,900":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:01:53.010000","team":"JAYDEN","detail":"Pick 5: Jordon Sweet (RUC) · $456,900","players":["Jordon Sweet"],"inverse":{"kind":"REMOVE_PLAYER","team":"JAYDEN","player":"Jordon Sweet"},"pick":5,"draftType":"Mid-Season"},"legacy|2026-05-27T20:00:29.138000|Drafted|PETO|Pick 4: Patrick Retschko (MID) · $281,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T20:00:29.138000","team":"PETO","detail":"Pick 4: Patrick Retschko (MID) · $281,100","players":["Patrick Retschko"],"inverse":{"kind":"REMOVE_PLAYER","team":"PETO","player":"Patrick Retschko"},"pick":4,"draftType":"Mid-Season"},"legacy|2026-05-27T19:59:23.262000|Drafted|TOM|Pick 3: Bailey J. Williams (RUC) · $432,400":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T19:59:23.262000","team":"TOM","detail":"Pick 3: Bailey J. Williams (RUC) · $432,400","players":["Bailey J. Williams"],"inverse":{"kind":"REMOVE_PLAYER","team":"TOM","player":"Bailey J. Williams"},"pick":3,"draftType":"Mid-Season"},"legacy|2026-05-27T19:58:08.926000|Drafted|CAMA|Pick 2: Joe Fonti (DEF) · $298,000":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T19:58:08.926000","team":"CAMA","detail":"Pick 2: Joe Fonti (DEF) · $298,000","players":["Joe Fonti"],"inverse":{"kind":"REMOVE_PLAYER","team":"CAMA","player":"Joe Fonti"},"pick":2,"draftType":"Mid-Season"},"legacy|2026-05-27T19:57:00.488000|Drafted|DARCY|Pick 1: Bodhi Uwland (DEF) · $525,100":{"source":"legacy","type":"Drafted","timestamp":"2026-05-27T19:57:00.488000","team":"DARCY","detail":"Pick 1: Bodhi Uwland (DEF) · $525,100","players":["Bodhi Uwland"],"inverse":{"kind":"REMOVE_PLAYER","team":"DARCY","player":"Bodhi Uwland"},"pick":1,"draftType":"Mid-Season"},"legacy|2026-05-27T19:01:04.678000|Delisted|DARCY|Jesse Hogan":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T19:01:04.678000","team":"DARCY","detail":"Jesse Hogan","players":["Jesse Hogan"],"inverse":{"kind":"RESTORE_PLAYER","team":"DARCY","record":{"player":"Jesse Hogan","contract":"Main","salary":416900,"position":"FWD","status":"Field","contractEnd":2027,"club":"GWS"}}},"legacy|2026-05-27T19:01:03.862000|Delisted|DARCY|Will Graham":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T19:01:03.862000","team":"DARCY","detail":"Will Graham","players":["Will Graham"],"inverse":{"kind":"RESTORE_PLAYER","team":"DARCY","record":{"player":"Will Graham","contract":"Main","salary":277800,"position":"MID","status":"Field","contractEnd":2027,"club":"Gold Coast"}}},"legacy|2026-05-27T19:01:02.868000|Delisted|DARCY|Cooper Lord":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T19:01:02.868000","team":"DARCY","detail":"Cooper Lord","players":["Cooper Lord"],"inverse":{"kind":"RESTORE_PLAYER","team":"DARCY","record":{"player":"Cooper Lord","contract":"Main","salary":324200,"position":"MID","status":"Field","contractEnd":2029,"club":"Carlton"}}},"legacy|2026-05-27T19:01:01.523000|Delisted|DARCY|Zak Johnson":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T19:01:01.523000","team":"DARCY","detail":"Zak Johnson","players":["Zak Johnson"],"inverse":{"kind":"RESTORE_PLAYER","team":"DARCY","record":{"player":"Zak Johnson","contract":"Main","salary":273600,"position":"DEF","status":"Field","contractEnd":2029,"club":"Essendon"}}},"legacy|2026-05-27T18:41:31.408000|Delisted|SCHULZ|Riley Onley":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T18:41:31.408000","team":"SCHULZ","detail":"Riley Onley","players":["Riley Onley"],"inverse":{"kind":"RESTORE_PLAYER","team":"SCHULZ","record":{"player":"Riley Onley","contract":"Rookie","salary":99100,"position":"MID","status":"Interchange","contractEnd":2027,"club":"Melbourne"}}},"legacy|2026-05-27T18:41:30.567000|Delisted|SCHULZ|Jackson Macrae":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T18:41:30.567000","team":"SCHULZ","detail":"Jackson Macrae","players":["Jackson Macrae"],"inverse":{"kind":"RESTORE_PLAYER","team":"SCHULZ","record":{"player":"Jackson Macrae","contract":"Main","salary":558400,"position":"FWD","status":"Field","contractEnd":2027,"club":"St Kilda"}}},"legacy|2026-05-27T18:41:29.722000|Delisted|SCHULZ|Matt Johnson":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T18:41:29.722000","team":"SCHULZ","detail":"Matt Johnson","players":["Matt Johnson"],"inverse":{"kind":"RESTORE_PLAYER","team":"SCHULZ","record":{"player":"Matt Johnson","contract":"Main","salary":393800,"position":"MID","status":"Field","contractEnd":2026,"club":"Fremantle"}}},"legacy|2026-05-27T18:41:28.711000|Delisted|SCHULZ|Jai Culley":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T18:41:28.711000","team":"SCHULZ","detail":"Jai Culley","players":["Jai Culley"],"inverse":{"kind":"RESTORE_PLAYER","team":"SCHULZ","record":{"player":"Jai Culley","contract":"Rookie","salary":291100,"position":"MID","status":"Field","contractEnd":2027,"club":"Melbourne"}}},"legacy|2026-05-27T18:41:27.398000|Delisted|SCHULZ|Christian Salem":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T18:41:27.398000","team":"SCHULZ","detail":"Christian Salem","players":["Christian Salem"],"inverse":{"kind":"RESTORE_PLAYER","team":"SCHULZ","record":{"player":"Christian Salem","contract":"Main","salary":420800,"position":"DEF","status":"Field","contractEnd":2027,"club":"Melbourne"}}},"legacy|2026-05-27T16:22:41.391000|Delisted|BRETT|Tom Atkins":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T16:22:41.391000","team":"BRETT","detail":"Tom Atkins","players":["Tom Atkins"],"inverse":{"kind":"RESTORE_PLAYER","team":"BRETT","record":{"player":"Tom Atkins","contract":"Main","salary":431600,"position":"MID","status":"Field","contractEnd":2028,"club":"Geelong"}}},"legacy|2026-05-27T16:21:34.576000|Delisted|BRETT|Sam Butler":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T16:21:34.576000","team":"BRETT","detail":"Sam Butler","players":["Sam Butler"],"inverse":{"kind":"RESTORE_PLAYER","team":"BRETT","record":{"player":"Sam Butler","contract":"Main","salary":126600,"position":"FWD","status":"Field","contractEnd":2028,"club":"Hawthorn"}}},"legacy|2026-05-27T11:57:12.168000|Delisted|TOM|Josh Sinn":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:57:12.168000","team":"TOM","detail":"Josh Sinn","players":["Josh Sinn"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"Josh Sinn","contract":"Main","salary":229500,"position":"DEF","status":"Field","contractEnd":2028,"club":"Port Adelaide"}}},"legacy|2026-05-27T11:54:56.202000|Delisted|TOM|Finlay Macrae":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:54:56.202000","team":"TOM","detail":"Finlay Macrae","players":["Finlay Macrae"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"Finlay Macrae","contract":"Main","salary":119900,"position":"FWD","status":"Field","contractEnd":2029,"club":"West Coast"}}},"legacy|2026-05-27T11:48:57.701000|Delisted|TOM|James Rowbottom":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:48:57.701000","team":"TOM","detail":"James Rowbottom","players":["James Rowbottom"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"James Rowbottom","contract":"Main","salary":441600,"position":"MID","status":"Field","contractEnd":2029,"club":"Sydney"}}},"legacy|2026-05-27T11:45:23.579000|Delisted|TOM|Dante Visentini":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:45:23.579000","team":"TOM","detail":"Dante Visentini","players":["Dante Visentini"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"Dante Visentini","contract":"Main","salary":292800,"position":"RUC","status":"Field","contractEnd":2028,"club":"Port Adelaide"}}},"legacy|2026-05-27T11:45:20.845000|Delisted|MARCUS|Thomas Liberatore":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:45:20.845000","team":"MARCUS","detail":"Thomas Liberatore","players":["Thomas Liberatore"],"inverse":{"kind":"RESTORE_PLAYER","team":"MARCUS","record":{"player":"Thomas Liberatore","contract":"Main","salary":561700,"position":"MID","status":"Field","contractEnd":2028,"club":"Western Bulldogs"}}},"legacy|2026-05-27T11:44:47.104000|Delisted|TOM|Jacob Hopper":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:44:47.104000","team":"TOM","detail":"Jacob Hopper","players":["Jacob Hopper"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"Jacob Hopper","contract":"Main","salary":439400,"position":"MID","status":"Field","contractEnd":2027,"club":"Richmond"}}},"legacy|2026-05-27T11:43:50.219000|Delisted|MARCUS|Lachlan Jones":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:43:50.219000","team":"MARCUS","detail":"Lachlan Jones","players":["Lachlan Jones"],"inverse":{"kind":"RESTORE_PLAYER","team":"MARCUS","record":{"player":"Lachlan Jones","contract":"Main","salary":318600,"position":"DEF","status":"Field","contractEnd":2027,"club":"Port Adelaide"}}},"legacy|2026-05-27T11:43:01.237000|Delisted|MARCUS|Darcy Moore":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:43:01.237000","team":"MARCUS","detail":"Darcy Moore","players":["Darcy Moore"],"inverse":{"kind":"RESTORE_PLAYER","team":"MARCUS","record":{"player":"Darcy Moore","contract":"Main","salary":505900,"position":"DEF","status":"Field","contractEnd":2027,"club":"Collingwood"}}},"legacy|2026-05-27T11:42:25.243000|Delisted|TOM|Brady Hough":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T11:42:25.243000","team":"TOM","detail":"Brady Hough","players":["Brady Hough"],"inverse":{"kind":"RESTORE_PLAYER","team":"TOM","record":{"player":"Brady Hough","contract":"Rookie","salary":370200,"position":"DEF","status":"Field","contractEnd":2027,"club":"West Coast"}}},"legacy|2026-05-27T10:19:13.879000|Delisted|KARIKAS|Charlie Curnow":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T10:19:13.879000","team":"KARIKAS","detail":"Charlie Curnow","players":["Charlie Curnow"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Charlie Curnow","contract":"Main","salary":545300,"position":"FWD","status":"Field","contractEnd":2027,"club":"Sydney"}}},"legacy|2026-05-27T10:19:12.737000|Delisted|KARIKAS|Ryan Maric":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T10:19:12.737000","team":"KARIKAS","detail":"Ryan Maric","players":["Ryan Maric"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Ryan Maric","contract":"Main","salary":483100,"position":"FWD","status":"Field","contractEnd":2028,"club":"West Coast"}}},"legacy|2026-05-27T10:19:00.363000|Rookie upgrade|BRETT|Angus Anderson: Rookie → Main ($113,500 → $224,300)":{"source":"legacy","type":"Rookie upgrade","timestamp":"2026-05-27T10:19:00.363000","team":"BRETT","detail":"Angus Anderson: Rookie → Main ($113,500 → $224,300)","players":["Angus Anderson"],"inverse":{"kind":"UNDO_ELEVATION","team":"BRETT","player":"Angus Anderson","contract":"Rookie","salary":113500,"contractEnd":2027,"position":"MID","status":"Field","club":"Collingwood"}},"legacy|2026-05-27T10:16:29.336000|Delisted|KARIKAS|Liam Reidy":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T10:16:29.336000","team":"KARIKAS","detail":"Liam Reidy","players":["Liam Reidy"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Liam Reidy","contract":"Main","salary":132600,"position":"RUC","status":"Field","contractEnd":2028,"club":"Carlton"}}},"legacy|2026-05-27T10:10:15|Rookie swap|TOM|Sam Taylor → Field; Josh Sinn → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-05-27T10:10:15","team":"TOM","detail":"Sam Taylor → Field; Josh Sinn → Interchange","players":["Sam Taylor","Josh Sinn"],"inverse":{"kind":"UNDO_SWAP","team":"TOM","playerIn":"Sam Taylor","playerOut":"Josh Sinn"}},"legacy|2026-05-27T10:01:46.925000|Trade|CAMA|Pat sends Nathan O'Driscoll · Cama sends pick 14":{"source":"legacy","type":"Trade","timestamp":"2026-05-27T10:01:46.925000","team":"CAMA","detail":"Pat sends Nathan O'Driscoll · Cama sends pick 14","players":["Nathan O'Driscoll"],"inverse":{"kind":"UNDO_TRADE","moves":[{"player":"Nathan O'Driscoll","from":"CAMA","to":"PAT"}]},"otherTeam":"PAT","picksA":[14],"picksB":[]},"legacy|2026-05-27T09:57:50.487000|Delisted|KARIKAS|Reef McInnes":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T09:57:50.487000","team":"KARIKAS","detail":"Reef McInnes","players":["Reef McInnes"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Reef McInnes","contract":"Rookie","salary":155900,"position":"DEF","status":"Interchange","contractEnd":2027,"club":"Collingwood"}}},"legacy|2026-05-27T09:57:49.433000|Delisted|KARIKAS|Harry Rowston":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T09:57:49.433000","team":"KARIKAS","detail":"Harry Rowston","players":["Harry Rowston"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Harry Rowston","contract":"Main","salary":271700,"position":"MID","status":"Field","contractEnd":2029,"club":"GWS"}}},"legacy|2026-05-27T09:57:48.426000|Delisted|KARIKAS|Jack Bowes":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T09:57:48.426000","team":"KARIKAS","detail":"Jack Bowes","players":["Jack Bowes"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Jack Bowes","contract":"Main","salary":341900,"position":"DEF","status":"Field","contractEnd":2027,"club":"Geelong"}}},"legacy|2026-05-27T09:55:44.447000|Delisted|KARIKAS|Jamie Elliott":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T09:55:44.447000","team":"KARIKAS","detail":"Jamie Elliott","players":["Jamie Elliott"],"inverse":{"kind":"RESTORE_PLAYER","team":"KARIKAS","record":{"player":"Jamie Elliott","contract":"Main","salary":404200,"position":"FWD","status":"Field","contractEnd":2029,"club":"Collingwood"}}},"legacy|2026-05-27T09:11:18.390000|Delisted|JAYDEN|Reilly O'Brien":{"source":"legacy","type":"Delisted","timestamp":"2026-05-27T09:11:18.390000","team":"JAYDEN","detail":"Reilly O'Brien","players":["Reilly O'Brien"],"inverse":{"kind":"RESTORE_PLAYER","team":"JAYDEN","record":{"player":"Reilly O'Brien","contract":"Main","salary":535300,"position":"RUC","status":"Field","contractEnd":2027,"club":"Adelaide"}}},"legacy|2026-05-26T22:45:37.850000|Trade|CAMA|Cama sends Karl Amon · Fenner sends pick 10":{"source":"legacy","type":"Trade","timestamp":"2026-05-26T22:45:37.850000","team":"CAMA","detail":"Cama sends Karl Amon · Fenner sends pick 10","players":["Karl Amon"],"inverse":{"kind":"UNDO_TRADE","moves":[{"player":"Karl Amon","from":"FENNER","to":"CAMA"}]},"otherTeam":"FENNER","picksA":[],"picksB":[10]},"legacy|2026-05-26T20:48:39.577000|Delisted|BRETT|Jarrod Berry":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T20:48:39.577000","team":"BRETT","detail":"Jarrod Berry","players":["Jarrod Berry"],"inverse":{"kind":"RESTORE_PLAYER","team":"BRETT","record":{"player":"Jarrod Berry","contract":"Main","salary":427500,"position":"MID","status":"Field","contractEnd":2027,"club":"Brisbane"}}},"legacy|2026-05-26T20:48:38.587000|Delisted|BRETT|Tom Brown":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T20:48:38.587000","team":"BRETT","detail":"Tom Brown","players":["Tom Brown"],"inverse":{"kind":"RESTORE_PLAYER","team":"BRETT","record":{"player":"Tom Brown","contract":"Main","salary":302000,"position":"DEF","status":"Field","contractEnd":2028,"club":"Richmond"}}},"legacy|2026-05-26T20:09:43.730000|Delisted|PAT|Jack Scrimshaw":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T20:09:43.730000","team":"PAT","detail":"Jack Scrimshaw","players":["Jack Scrimshaw"],"inverse":{"kind":"RESTORE_PLAYER","team":"PAT","record":{"player":"Jack Scrimshaw","contract":"Main","salary":441800,"position":"DEF","status":"Field","contractEnd":2028,"club":"Hawthorn"}}},"legacy|2026-05-26T16:48:24.761000|Delisted|CAMA|James Worpel":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T16:48:24.761000","team":"CAMA","detail":"James Worpel","players":["James Worpel"],"inverse":{"kind":"RESTORE_PLAYER","team":"CAMA","record":{"player":"James Worpel","contract":"Main","salary":403500,"position":"MID","status":"Field","contractEnd":2029,"club":"Geelong"}}},"legacy|2026-05-26T16:48:24.057000|Delisted|CAMA|Oscar Allen":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T16:48:24.057000","team":"CAMA","detail":"Oscar Allen","players":["Oscar Allen"],"inverse":{"kind":"RESTORE_PLAYER","team":"CAMA","record":{"player":"Oscar Allen","contract":"Main","salary":317000,"position":"FWD","status":"Field","contractEnd":2029,"club":"Brisbane"}}},"legacy|2026-05-26T16:48:23.473000|Delisted|CAMA|Jamarra Ugle-Hagan":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T16:48:23.473000","team":"CAMA","detail":"Jamarra Ugle-Hagan","players":["Jamarra Ugle-Hagan"],"inverse":{"kind":"RESTORE_PLAYER","team":"CAMA","record":{"player":"Jamarra Ugle-Hagan","contract":"Main","salary":214100,"position":"FWD","status":"Field","contractEnd":2029,"club":"Gold Coast"}}},"legacy|2026-05-26T16:48:22.900000|Delisted|CAMA|Elijah Hollands":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T16:48:22.900000","team":"CAMA","detail":"Elijah Hollands","players":["Elijah Hollands"],"inverse":{"kind":"RESTORE_PLAYER","team":"CAMA","record":{"player":"Elijah Hollands","contract":"Main","salary":276300,"position":"MID","status":"Field","contractEnd":2027,"club":"Carlton"}}},"legacy|2026-05-26T16:48:22.332000|Delisted|CAMA|Judd McVee":{"source":"legacy","type":"Delisted","timestamp":"2026-05-26T16:48:22.332000","team":"CAMA","detail":"Judd McVee","players":["Judd McVee"],"inverse":{"kind":"RESTORE_PLAYER","team":"CAMA","record":{"player":"Judd McVee","contract":"Main","salary":310700,"position":"DEF","status":"Field","contractEnd":2029,"club":"Fremantle"}}},"legacy|2026-05-25T20:37:54.644000|Delisted|PAT|Harrison Jones":{"source":"legacy","type":"Delisted","timestamp":"2026-05-25T20:37:54.644000","team":"PAT","detail":"Harrison Jones","players":["Harrison Jones"],"inverse":{"kind":"RESTORE_PLAYER","team":"PAT","record":{"player":"Harrison Jones","contract":"Main","salary":238600,"position":"FWD","status":"Field","contractEnd":2029,"club":"Essendon"}}},"legacy|2026-05-25T20:37:53.831000|Delisted|PAT|Archer Reid":{"source":"legacy","type":"Delisted","timestamp":"2026-05-25T20:37:53.831000","team":"PAT","detail":"Archer Reid","players":["Archer Reid"],"inverse":{"kind":"RESTORE_PLAYER","team":"PAT","record":{"player":"Archer Reid","contract":"Main","salary":216700,"position":"RUC","status":"Field","contractEnd":2028,"club":"West Coast"}}},"legacy|2026-05-25T10:20:13.612000|Delisted|PETO|Adam Saad":{"source":"legacy","type":"Delisted","timestamp":"2026-05-25T10:20:13.612000","team":"PETO","detail":"Adam Saad","players":["Adam Saad"],"inverse":{"kind":"RESTORE_PLAYER","team":"PETO","record":{"player":"Adam Saad","contract":"Main","salary":500700,"position":"DEF","status":"Field","contractEnd":2027,"club":"Carlton"}}},"legacy|2026-05-25T10:18:19.605000|Delisted|FENNER|Jed Walter":{"source":"legacy","type":"Delisted","timestamp":"2026-05-25T10:18:19.605000","team":"FENNER","detail":"Jed Walter","players":["Jed Walter"],"inverse":{"kind":"RESTORE_PLAYER","team":"FENNER","record":{"player":"Jed Walter","contract":"Main","salary":198300,"position":"FWD","status":"Field","contractEnd":2027,"club":"Gold Coast"}}},"legacy|2026-05-24T21:42:21.107000|Delisted|PETO|Cody Angove":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:42:21.107000","team":"PETO","detail":"Cody Angove","players":["Cody Angove"],"inverse":{"kind":"RESTORE_PLAYER","team":"PETO","record":{"player":"Cody Angove","contract":"Main","salary":113500,"position":"FWD","status":"Field","contractEnd":2028,"club":"GWS"}}},"legacy|2026-05-24T21:42:20.596000|Delisted|PETO|Will Brodie":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:42:20.596000","team":"PETO","detail":"Will Brodie","players":["Will Brodie"],"inverse":{"kind":"RESTORE_PLAYER","team":"PETO","record":{"player":"Will Brodie","contract":"Main","salary":119900,"position":"MID","status":"Field","contractEnd":2029,"club":"Port Adelaide"}}},"legacy|2026-05-24T21:42:20.056000|Delisted|PETO|Brayden Fiorini":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:42:20.056000","team":"PETO","detail":"Brayden Fiorini","players":["Brayden Fiorini"],"inverse":{"kind":"RESTORE_PLAYER","team":"PETO","record":{"player":"Brayden Fiorini","contract":"Main","salary":515100,"position":"MID","status":"Field","contractEnd":2029,"club":"Essendon"}}},"legacy|2026-05-24T21:35:58.865000|Delisted|FENNER|Lloyd Meek":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:35:58.865000","team":"FENNER","detail":"Lloyd Meek","players":["Lloyd Meek"],"inverse":{"kind":"RESTORE_PLAYER","team":"FENNER","record":{"player":"Lloyd Meek","contract":"Main","salary":529700,"position":"RUC","status":"Field","contractEnd":2027,"club":"Hawthorn"}}},"legacy|2026-05-24T21:25:04.338000|Delisted|SEMINI|Xavier Duursma":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:25:04.338000","team":"SEMINI","detail":"Xavier Duursma","players":["Xavier Duursma"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Xavier Duursma","contract":"Main","salary":373200,"position":"MID","status":"Field","contractEnd":2027,"club":"Essendon"}}},"legacy|2026-05-24T21:22:40.488000|Delisted|SEMINI|Ethan Read":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:22:40.488000","team":"SEMINI","detail":"Ethan Read","players":["Ethan Read"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Ethan Read","contract":"Main","salary":171300,"position":"RUC","status":"Interchange","contractEnd":2027,"club":"Gold Coast"}}},"legacy|2026-05-24T21:21:12.845000|Delisted|SEMINI|Jack Buckley":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:21:12.845000","team":"SEMINI","detail":"Jack Buckley","players":["Jack Buckley"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Jack Buckley","contract":"Rookie","salary":399900,"position":"DEF","status":"Field","contractEnd":2027,"club":"GWS"}}},"legacy|2026-05-24T21:20:05.536000|Delisted|SEMINI|Adam Treloar":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:20:05.536000","team":"SEMINI","detail":"Adam Treloar","players":["Adam Treloar"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Adam Treloar","contract":"Main","salary":311700,"position":"MID","status":"Interchange","contractEnd":2029,"club":"Western Bulldogs"}}},"legacy|2026-05-24T21:18:49.693000|Delisted|SEMINI|Liam Baker":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:18:49.693000","team":"SEMINI","detail":"Liam Baker","players":["Liam Baker"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Liam Baker","contract":"Main","salary":443600,"position":"FWD","status":"Field","contractEnd":2028,"club":"West Coast"}}},"legacy|2026-05-24T21:16:53.331000|Delisted|SEMINI|Steele Sidebottom":{"source":"legacy","type":"Delisted","timestamp":"2026-05-24T21:16:53.331000","team":"SEMINI","detail":"Steele Sidebottom","players":["Steele Sidebottom"],"inverse":{"kind":"RESTORE_PLAYER","team":"SEMINI","record":{"player":"Steele Sidebottom","contract":"Main","salary":499600,"position":"MID","status":"Field","contractEnd":2028,"club":"Collingwood"}}},"legacy|2026-05-07T19:53:59.730000|Rookie swap|PAT|Jake Bowey → Field; Changkuoth Jiath → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-05-07T19:53:59.730000","team":"PAT","detail":"Jake Bowey → Field; Changkuoth Jiath → Interchange","players":["Jake Bowey","Changkuoth Jiath"],"inverse":{"kind":"UNDO_SWAP","team":"PAT","playerIn":"Jake Bowey","playerOut":"Changkuoth Jiath"}},"legacy|2026-04-09T16:26:47.114000|Rookie swap|BRETT|Angus Anderson → Field; Connor Rozee → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-04-09T16:26:47.114000","team":"BRETT","detail":"Angus Anderson → Field; Connor Rozee → Interchange","players":["Angus Anderson","Connor Rozee"],"inverse":{"kind":"UNDO_SWAP","team":"BRETT","playerIn":"Angus Anderson","playerOut":"Connor Rozee"}},"legacy|2026-03-26T07:59:27.392000|Rookie swap|SCHULZ|Jai Culley → Field; Toby Nankervis → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-26T07:59:27.392000","team":"SCHULZ","detail":"Jai Culley → Field; Toby Nankervis → Interchange","players":["Jai Culley","Toby Nankervis"],"inverse":{"kind":"UNDO_SWAP","team":"SCHULZ","playerIn":"Jai Culley","playerOut":"Toby Nankervis"}},"legacy|2026-03-19T11:31:46.031000|Rookie swap|SEMINI|Jack Buckley → Field; Ethan Read → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-19T11:31:46.031000","team":"SEMINI","detail":"Jack Buckley → Field; Ethan Read → Interchange","players":["Jack Buckley","Ethan Read"],"inverse":{"kind":"UNDO_SWAP","team":"SEMINI","playerIn":"Jack Buckley","playerOut":"Ethan Read"}},"legacy|2026-03-19T11:24:44.997000|Rookie swap|PETO|Brayden Cook → Field; Braeden Campbell → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-19T11:24:44.997000","team":"PETO","detail":"Brayden Cook → Field; Braeden Campbell → Interchange","players":["Brayden Cook","Braeden Campbell"],"inverse":{"kind":"UNDO_SWAP","team":"PETO","playerIn":"Brayden Cook","playerOut":"Braeden Campbell"}},"legacy|2026-03-10T11:31:46|Rookie swap|BRETT|Logan McDonald → Field; Darcy Jones → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-10T11:31:46","team":"BRETT","detail":"Logan McDonald → Field; Darcy Jones → Interchange","players":["Logan McDonald","Darcy Jones"],"inverse":{"kind":"UNDO_SWAP","team":"BRETT","playerIn":"Logan McDonald","playerOut":"Darcy Jones"}},"legacy|2026-03-10T10:31:46|Rookie swap|TOM|Brady Hough → Field; Sam Taylor → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-10T10:31:46","team":"TOM","detail":"Brady Hough → Field; Sam Taylor → Interchange","players":["Changkuoth Jiath","Jake Bowey"],"inverse":{"kind":"UNDO_SWAP","team":"TOM","playerIn":"Changkuoth Jiath","playerOut":"Jake Bowey"}},"legacy|2026-03-10T10:31:46|Rookie swap|PAT|Changkuoth Jiath → Field; Jake Bowey → Interchange":{"source":"legacy","type":"Rookie swap","timestamp":"2026-03-10T10:31:46","team":"PAT","detail":"Changkuoth Jiath → Field; Jake Bowey → Interchange","players":["Changkuoth Jiath","Jake Bowey"],"inverse":{"kind":"UNDO_SWAP","team":"PAT","playerIn":"Changkuoth Jiath","playerOut":"Jake Bowey"}}};
  const INITIAL_FIGUREHEAD_PHOTOS = {
    'max holmes':'assets/figureheads/max-holmes.webp',
    'nasiah wanganeen milera':'assets/figureheads/nasiah-wanganeen-milera.webp',
    'errol gulden':'assets/figureheads/errol-gulden.webp',
    'matt rowell':'assets/figureheads/matt-rowell.webp',
    'brodie grundy':'assets/figureheads/brodie-grundy.webp',
    'nick daicos':'assets/figureheads/nick-daicos.webp',
    'harry sheezel':'assets/figureheads/harry-sheezel.webp',
    'zak butters':'assets/figureheads/zak-butters.webp',
    'bailey smith':'assets/figureheads/bailey-smith.webp',
    'will ashcroft':'assets/figureheads/will-ashcroft.webp',
    'max gawn':'assets/figureheads/max-gawn.webp',
    'clayton oliver':'assets/figureheads/clayton-oliver.webp'
  };
  const AFL_TEAMS = [
    ['ADE','Adelaide'],['BRL','Brisbane'],['CAR','Carlton'],['COL','Collingwood'],['ESS','Essendon'],['FRE','Fremantle'],
    ['GEE','Geelong'],['GCS','Gold Coast'],['GWS','GWS'],['HAW','Hawthorn'],['MEL','Melbourne'],['NTH','North Melbourne'],
    ['PTA','Port Adelaide'],['RIC','Richmond'],['STK','St Kilda'],['SYD','Sydney'],['WBD','Western Bulldogs'],['WCE','West Coast']
  ];
  const AFL_CODE_SET = new Set(AFL_TEAMS.map(x=>x[0]));
  const AFL_NAME_TO_CODE = Object.fromEntries(AFL_TEAMS.flatMap(([code,name])=>[[name.toUpperCase(),code],[code,code]]));
  const AFL_CLUB_TO_CODE = {
    'ADELAIDE':'ADE','ADELAIDE CROWS':'ADE','BRISBANE':'BRL','BRISBANE LIONS':'BRL','CARLTON':'CAR','CARLTON BLUES':'CAR',
    'COLLINGWOOD':'COL','COLLINGWOOD MAGPIES':'COL','ESSENDON':'ESS','ESSENDON BOMBERS':'ESS','FREMANTLE':'FRE','FREMANTLE DOCKERS':'FRE',
    'GEELONG':'GEE','GEELONG CATS':'GEE','GOLD COAST':'GCS','GOLD COAST SUNS':'GCS','GWS':'GWS','GWS GIANTS':'GWS','GREATER WESTERN SYDNEY':'GWS',
    'HAWTHORN':'HAW','HAWTHORN HAWKS':'HAW','MELBOURNE':'MEL','MELBOURNE DEMONS':'MEL','NORTH MELBOURNE':'NTH','NORTH MELBOURNE KANGAROOS':'NTH',
    'PORT ADELAIDE':'PTA','PORT ADELAIDE POWER':'PTA','RICHMOND':'RIC','RICHMOND TIGERS':'RIC','ST KILDA':'STK','ST KILDA SAINTS':'STK',
    'SYDNEY':'SYD','SYDNEY SWANS':'SYD','WESTERN BULLDOGS':'WBD','WEST COAST':'WCE','WEST COAST EAGLES':'WCE'
  };
  let selectedRosterFilter = 'ALL';
  let teamRosterViewMode = 'CURRENT';
  const plannerPreviewTradeIds = new Set();
  let draftSelection = null;
  let draftSearch = '';
  let commissionerTab = 'today';
  let siteEntryCompleted = false;
  let siteEntryTransitioning = false;
  let matchupScoreEditOpen = false;
  let reversingTransactionKey = '';
  let transactionScope = 'mine';
  let proposalCache = [];
  let draftTicker = null;
  let currentIdentity = (()=>{try{const st=localStorage.getItem('pegs-keep-signed-in-v15')?localStorage:sessionStorage;return JSON.parse(st.getItem(IDENTITY_KEY)||'{"role":"public"}');}catch(_){return {role:'public'};}})();
  let draftPoolCache = null;
  let backupCache = [];
  let auditCache = [];
  let autoBackupTimer = null;
  let autoBackupKeys = new Set();
  let teamAccountsCache = [];
  let teamCredentialCache = [];
  // Background polling used to fully re-render the current page every 10 seconds,
  // which destroyed unsent trade selections and Commissioner form input. Track
  // genuine user edits and let background data continue syncing without replacing
  // the active DOM until the user navigates or completes an action.
  let interactionDraftDirty = false;
  let backgroundRenderPending = false;
  let lastRenderedStateFingerprint = '';
  let lastRenderedHash = '';
  const loadedPlayerPortraits = new Set();
  const failedPlayerPortraits = new Set();
  // Keep decoded team portraits alive after first load. Mobile Safari/Chrome can
  // otherwise repeatedly re-rasterize the 28-player field while scrolling or
  // switching back to Teams, which presents as headshot flicker.
  const retainedPlayerPortraits = new Map();

  const UI_RENDER_STATE_KEYS = [OVERRIDE_KEY,SELECTION_OVERRIDE_KEY,COMM_ACTIONS_KEY,TRANSACTION_REVERSALS_KEY,DRAFT_STATE_KEY,PROPOSALS_KEY,SEASON_SETUP_KEY,SEASON_RESULTS_KEY,LIVE_FEED_KEY,OPENING_BANK_KEY,PROPOSAL_WINDOWS_KEY,SCORING_SNAPSHOTS_KEY,DRAFT_POOL_KEY,PLAYER_MASTER_KEY,FIGUREHEAD_OVERRIDE_KEY];
  function uiStateFingerprint(){ return UI_RENDER_STATE_KEYS.map(key=>localStorage.getItem(key)||'').join('\u241f') + '\u241e' + JSON.stringify(proposalCache||[]); }

  const DRAFT_ROUNDS = { 'Pre-Season': 10, 'Rookie Draft': 3, 'Mid-Season': 10 };
  const OPENING_ROUND_LAST_SEASON = 2026;
  function openingRoundBankingAllowed(season){ return Number(season||0) <= OPENING_ROUND_LAST_SEASON; }

  function markInteractionDraft(){ interactionDraftDirty=true; }
  function clearInteractionDraft(){ interactionDraftDirty=false; backgroundRenderPending=false; }
  function protectedInteractionTarget(target){
    if(!target||!target.matches)return false;
    if(['round-select','results-round-select'].includes(target.id))return false;
    if(!target.matches('input:not([type="hidden"]):not([type="button"]):not([type="submit"]), select, textarea, [contenteditable="true"]'))return false;
    if(target.disabled||target.readOnly)return false;
    return main.contains(target)||commissionerContent.contains(target)||teamLoginContent.contains(target);
  }
  function backgroundRefreshUi({commissioner=false}={}){
    updateSessionUI();
    const nextFingerprint=uiStateFingerprint();
    if(nextFingerprint===lastRenderedStateFingerprint)return false;
    if(interactionDraftDirty){backgroundRenderPending=true;return false;}
    render();
    if(commissioner&&commissionerDialog.open)renderCommissionerControls();
    return true;
  }

  function esc(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function money(value) {
    const n = Number(value || 0);
    return '$' + Math.round(n).toLocaleString('en-AU');
  }

  function compactMoney(value) {
    const n = Number(value || 0);
    if (n >= 1000000) return '$' + (n / 1000000).toFixed(2) + 'm';
    return '$' + Math.round(n / 1000) + 'k';
  }

  function fmtDate(value) {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return String(value);
    return new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(d);
  }

  function team(key) {
    return teamMap[String(key || '').toUpperCase()] || { key, owner: key, name: key, code: String(key || '').slice(0, 3), accent: '#4d91ff', caps: {}, counts: {} };
  }

  function getFigureheadOverrides(){try{return JSON.parse(localStorage.getItem(FIGUREHEAD_OVERRIDE_KEY)||'{}');}catch(_){return {};}}
  function saveFigureheadOverrides(value){void persist('figurehead_overrides',value);}
  function playerPoolRecord(name){return D.playerPool.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(name))||null;}
  function figureheadAverage(name,club=''){
    const feed=getLiveFeed(),rec=feedRecordFor(name,club,feed),liveAvg=Number(rec?.average||0);
    if(Number(feed.season)===currentSeason()&&liveAvg>0)return liveAvg;
    return Number(playerPoolRecord(name)?.average||0);
  }
  function figureheadPlayer(key){
    const teamKey=String(key||'').toUpperCase(),rows=(effectiveRosters()[teamKey]||[]),override=getFigureheadOverrides()[teamKey];
    if(override){const row=rows.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(override));if(row)return {...row,average:figureheadAverage(row.player),manual:true};}
    const ranked=rows.map(r=>({...r,average:figureheadAverage(r.player)})).sort((a,b)=>Number(b.average||0)-Number(a.average||0));
    return ranked[0]||{player:team(key).owner,club:'',average:0,manual:false};
  }
  function playerPhotoUrl(player,club){
    const known=INITIAL_FIGUREHEAD_PHOTOS[canonicalPlayerName(player)]; if(known)return window.PEGS_NO_WEBP?known.replace(/\.webp$/,'.png'):known;
    const scName=registerScName(player,club); if(scName)player=scName;
    if(!backendConfigured())return '';
    const teamCode=AFL_CLUB_TO_CODE[String(club||'').toUpperCase()]||AFL_NAME_TO_CODE[String(club||'').toUpperCase()]||String(club||'').toUpperCase();
    const fn=CONFIG.playerPhotoFunction||'supercoach-photo';
    return `${CONFIG.supabaseUrl.replace(/\/$/,'')}/functions/v1/${encodeURIComponent(fn)}?player=${encodeURIComponent(player)}&team=${encodeURIComponent(teamCode)}&v=3`;
  }
  // ---- Photo queue --------------------------------------------------------
  const PHOTO_PARALLEL=4,PHOTO_TRIES=3,photoQueue={high:[],low:[],queued:new Set(),tries:new Map(),busy:0};
  function isRemotePhoto(src){return /\/functions\/v1\//.test(String(src||''));}
  // Local images (figurehead artwork) load straight away; remote photos wait their turn.
  function photoAttr(src){
    if(!isRemotePhoto(src)||loadedPlayerPortraits.has(src))return `src="${esc(src)}"`;
    queuePhoto(src);return `data-photo="${esc(src)}"`;
  }
  function queuePhoto(src,low=false){
    if(!src||loadedPlayerPortraits.has(src)||failedPlayerPortraits.has(src))return;
    if(photoQueue.queued.has(src)){if(!low){const i=photoQueue.low.indexOf(src);if(i>=0){photoQueue.low.splice(i,1);photoQueue.high.push(src);}}return;}
    photoQueue.queued.add(src);(low?photoQueue.low:photoQueue.high).push(src);
    queueMicrotask(pumpPhotos);
  }
  function pumpPhotos(){
    while(photoQueue.busy<PHOTO_PARALLEL){
      const src=photoQueue.high.shift()||photoQueue.low.shift();if(!src)return;
      photoQueue.busy++;
      const img=new Image();img.decoding='async';img.referrerPolicy='no-referrer';
      const done=ok=>{
        photoQueue.busy--;
        if(ok){loadedPlayerPortraits.add(src);failedPlayerPortraits.delete(src);photoQueue.queued.delete(src);retainedPlayerPortraits.set(src,img);showPhoto(src);}
        else{const n=(photoQueue.tries.get(src)||0)+1;photoQueue.tries.set(src,n);
          if(n<PHOTO_TRIES)setTimeout(()=>{photoQueue.high.push(src);pumpPhotos();},n*3000);
          else{failedPlayerPortraits.add(src);photoQueue.queued.delete(src);document.querySelectorAll('img[data-photo]').forEach(im=>{if(im.dataset.photo===src)im.remove();});}}
        pumpPhotos();
      };
      img.onload=()=>done(true);img.onerror=()=>done(false);img.src=src;
    }
  }
  function showPhoto(src){document.querySelectorAll('img[data-photo]').forEach(im=>{if(im.dataset.photo===src&&!im.getAttribute('src'))im.src=src;});}
  // Screens are re-drawn often; any photo placeholder that appears is filled
  // from the cache or queued, in page order.
  new MutationObserver(muts=>{for(const m of muts)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
    const imgs=n.matches?.('img[data-photo]')?[n]:[...(n.querySelectorAll?.('img[data-photo]')||[])];
    for(const im of imgs){const s=im.dataset.photo;if(im.getAttribute('src'))continue;if(loadedPlayerPortraits.has(s))im.src=s;else if(failedPlayerPortraits.has(s))im.remove();else queuePhoto(s);}
  }}).observe(document.documentElement,{childList:true,subtree:true});
  function retainPlayerPortrait(src){if(isRemotePhoto(src))queuePhoto(src,true);}
  function warmTeamPortraitCache(teamKey){
    const rows=effectiveRosters()?.[String(teamKey||'').toUpperCase()]||[];
    for(const rec of rows){const src=playerPhotoUrl(rec.player,rec.club);if(src)retainPlayerPortrait(src);}
  }
  function draftPickPhoto(d){
    const t=team(d.team),src=playerPhotoUrl(d.player,d.club),initials=String(d.player||'').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
    return `<span class="team-figurehead sm draft-pick-photo" style="--accent:${esc(t.accent)}" title="${esc(d.player)} — ${esc(t.name)}"><span class="figurehead-fallback" aria-hidden="true">${esc(initials||t.code)}</span>${src?`<img ${photoAttr(src)} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.parentElement.classList.add('photo-ready')" onerror="this.remove()">`:''}</span>`;
  }
  function figurehead(key,size=''){
    const t=team(key),p=figureheadPlayer(key),src=playerPhotoUrl(p.player,p.club),initials=String(p.player||t.owner).split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
    // Keep the initials visible until a portrait has actually decoded. If a
    // remote player photo is missing or malformed, the figurehead stays as a
    // clean branded fallback instead of showing a broken-image state.
    return `<span class="team-figurehead ${size}" style="--accent:${esc(t.accent)}" title="${esc(p.player)} — ${esc(t.name)}"><span class="figurehead-fallback" aria-hidden="true">${esc(initials||t.code)}</span>${src?`<img ${photoAttr(src)} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.parentElement.classList.add('photo-ready')" onerror="this.remove()">`:''}</span>`;
  }

  function teamIdentity(key, size = '') {
    const t = team(key);
    return `<div class="team-identity">${figurehead(key, size)}<div class="team-meta"><strong>${esc(t.owner)}</strong><small>${esc(t.name)}</small></div></div>`;
  }

  function getOverrides() {
    try { return JSON.parse(localStorage.getItem(OVERRIDE_KEY) || '{}'); }
    catch (_) { return {}; }
  }

  function saveOverrides(value) { void persist('score_overrides', value); }
  function getSelectionOverrides(){try{return JSON.parse(localStorage.getItem(SELECTION_OVERRIDE_KEY)||'{}');}catch(_){return {};}}
  function selectionOverride(round,teamKey,player){const all=getSelectionOverrides(),id=overrideId(round,teamKey,player);return String(all[id]||'').toUpperCase();}
  function saveSelectionOverrides(value){void persist('selection_overrides',value);}

  function getCommissionerActions() {
    try { return JSON.parse(localStorage.getItem(COMM_ACTIONS_KEY) || '[]'); } catch (_) { return []; }
  }
  // v15: history records are created by the server (addCommissionerAction inside an official change).
  function saveCommissionerActions(value) { if(backendConfigured())throw new Error('Internal: history is saved through official changes.'); localStorage.setItem(COMM_ACTIONS_KEY, JSON.stringify(value)); }
  function getTransactionReversals(){try{return JSON.parse(localStorage.getItem(TRANSACTION_REVERSALS_KEY)||'{}');}catch(_){return {};}}
  function saveTransactionReversals(value){void persist('transaction_reversals',value,{share:false});}
  function legacyTransactionKey(x){return ['legacy',x?.timestamp||'',x?.type||'',x?.team||x?.teamA||'',x?.detail||''].join('|');}
  function modernTransactionKey(x){return ['modern',x?.timestamp||'',x?.type||'',x?.team||x?.teamA||'',x?.detail||''].join('|');}
  function visibleLegacyTransactions(){const deleted=getTransactionReversals();return (D.transactions||[]).filter(x=>!deleted[legacyTransactionKey(x)]);}
  function getDraftState() {
    try { return JSON.parse(localStorage.getItem(DRAFT_STATE_KEY) || '{}'); } catch (_) { return {}; }
  }
  function saveDraftState(value) { void persist('draft_state', value); }
  function rosterCycleTargetSeason(){
    const setup=getSeasonSetup(),status=String(setup?.status||'').toUpperCase();
    return Number(!setup?.active&&status==='COMPLETE'?Number(setup.season||D.meta.season||2026)+1:setup?.season||D.meta.season||2026);
  }
  function defaultRosterCycle(season=rosterCycleTargetSeason()){
    const target=Number(season||rosterCycleTargetSeason()),setup=getSeasonSetup(),draft=getDraftState(),snaps=getScoringSnapshots()?.[String(target)]||{},isActive=Boolean(setup?.active&&Number(setup.season)===target),completed=Number(setup?.completedThroughRound||0),regular=Number(setup?.pegsRegularRounds||20),midAfter=midSeasonDraftRound(setup?.midSeasonDraftAfterRound,regular);
    let phase='PRESEASON_LIST_PENDING';
    if(draft?.active&&Number(draft.season)===target){const dt=normalizedDraftType(draft.type);phase=dt==='Mid-Season'?'MIDSEASON_DRAFT':dt==='Rookie Draft'?'ROOKIE_DRAFT':'PRESEASON_DRAFT';}
    else if(isActive&&completed>=regular)phase='FINALS';
    else if(isActive&&snaps.midSeason)phase='POST_MIDSEASON_LOCKED';
    else if(isActive&&completed>=midAfter)phase='MIDSEASON_LIST_PENDING';
    else if(snaps.preSeason)phase='ROSTERS_LOCKED';
    return {season:target,phase,updatedAt:null,preSeasonListRequiredAt:phase==='PRESEASON_LIST_PENDING'?new Date().toISOString():null,preSeasonWindowOpenedAt:null,preSeasonWindowClosedAt:null,preSeasonDraftCompletedAt:snaps.preSeason?.capturedAt||null,midSeasonListRequiredAt:phase==='MIDSEASON_LIST_PENDING'?new Date().toISOString():null,midSeasonWindowOpenedAt:null,midSeasonWindowClosedAt:null,midSeasonDraftCompletedAt:snaps.midSeason?.capturedAt||null};
  }
  function rosterCyclePhaseWindow(phase){return phase==='PRESEASON_WINDOW_OPEN'?'Pre-Season':phase==='MIDSEASON_WINDOW_OPEN'?'Mid-Season':'';}
  function defaultProposalWindows(){
    const cycle=defaultRosterCycle(),windowPhase=rosterCyclePhaseWindow(cycle.phase),open=Boolean(windowPhase),season=cycle.season;
    return {
      trade:{open,phase:windowPhase||'Pre-Season',openedAt:open?new Date().toISOString():null,closedAt:null},
      delist:{open,phase:windowPhase||'Pre-Season',openedAt:open?new Date().toISOString():null,closedAt:null},
      elevation:{open,phase:windowPhase||'Pre-Season',season,openedAt:open?new Date().toISOString():null,closedAt:null},
      rosterCycle:cycle
    };
  }
  function normalizeProposalWindows(saved){
    const base=defaultProposalWindows(),target=rosterCycleTargetSeason(),prior=saved&&typeof saved==='object'?saved:{},savedCycle=prior.rosterCycle&&Number(prior.rosterCycle.season)===target?prior.rosterCycle:null;
    let cycle={...defaultRosterCycle(target),...(savedCycle||{}),season:target};
    const master=getPlayerMaster(),masterConfirmed=(wanted)=>Boolean(master&&master.complete&&master.confirmed_at&&Number(master.season)===target&&normalizedDraftType(master.phase)===wanted);
    if(cycle.phase==='PRESEASON_WINDOW_OPEN'&&!masterConfirmed('Pre-Season'))cycle={...cycle,phase:'PRESEASON_LIST_PENDING',updatedAt:cycle.updatedAt||new Date().toISOString(),lastReason:'supercoach_player_list_required'};
    if(cycle.phase==='MIDSEASON_WINDOW_OPEN'&&!masterConfirmed('Mid-Season'))cycle={...cycle,phase:'MIDSEASON_LIST_PENDING',updatedAt:cycle.updatedAt||new Date().toISOString(),lastReason:'supercoach_player_list_required'};
    const windowPhase=rosterCyclePhaseWindow(cycle.phase),open=Boolean(windowPhase),stamp=cycle.updatedAt||new Date().toISOString();
    return {
      trade:{...base.trade,...(prior.trade||{}),open,phase:windowPhase||prior.trade?.phase||'Pre-Season',openedAt:open?(prior.trade?.openedAt||stamp):prior.trade?.openedAt||null,closedAt:open?null:prior.trade?.closedAt||stamp},
      delist:{...base.delist,...(prior.delist||{}),open,phase:windowPhase||prior.delist?.phase||'Pre-Season',openedAt:open?(prior.delist?.openedAt||stamp):prior.delist?.openedAt||null,closedAt:open?null:prior.delist?.closedAt||stamp},
      elevation:{...base.elevation,...(prior.elevation||{}),open,phase:windowPhase||prior.elevation?.phase||'Pre-Season',season:target,openedAt:open?(prior.elevation?.openedAt||stamp):prior.elevation?.openedAt||null,closedAt:open?null:prior.elevation?.closedAt||stamp},
      rosterCycle:cycle
    };
  }
  function getProposalWindows(){
    try{return normalizeProposalWindows(JSON.parse(localStorage.getItem(PROPOSAL_WINDOWS_KEY)||'null'));}
    catch(_){return normalizeProposalWindows(null);}
  }
  function saveProposalWindows(value){const clean=normalizeProposalWindows(value);void persist('proposal_windows',clean);return clean;}
  function rosterCycleState(){return getProposalWindows().rosterCycle||defaultRosterCycle();}
  function setRosterCyclePhase(phase,{season=null,reason=''}={}){
    const w=getProposalWindows(),now=new Date().toISOString(),target=Number(season||w.rosterCycle?.season||rosterCycleTargetSeason()),cycle={...(w.rosterCycle||defaultRosterCycle()),season:target,phase:String(phase),updatedAt:now,lastReason:reason||''},windowPhase=rosterCyclePhaseWindow(phase),open=Boolean(windowPhase);
    if(phase==='PRESEASON_LIST_PENDING')cycle.preSeasonListRequiredAt=now;
    if(phase==='PRESEASON_WINDOW_OPEN')cycle.preSeasonWindowOpenedAt=now;
    if(phase==='PRESEASON_DRAFT')cycle.preSeasonWindowClosedAt=now;
    if(phase==='ROOKIE_DRAFT')cycle.preSeasonDraftCompletedAt=now;
    if(phase==='ROSTERS_LOCKED')cycle.rookieDraftCompletedAt=now;
    if(phase==='MIDSEASON_LIST_PENDING')cycle.midSeasonListRequiredAt=now;
    if(phase==='MIDSEASON_WINDOW_OPEN')cycle.midSeasonWindowOpenedAt=now;
    if(phase==='MIDSEASON_DRAFT')cycle.midSeasonWindowClosedAt=now;
    if(phase==='POST_MIDSEASON_LOCKED')cycle.midSeasonDraftCompletedAt=now;
    if(phase==='FINALS')cycle.finalsLockedAt=cycle.finalsLockedAt||now;
    const slot=(prev)=>({...prev,open,phase:windowPhase||prev?.phase||'Pre-Season',openedAt:open?now:prev?.openedAt||null,closedAt:open?null:now});
    return saveProposalWindows({...w,trade:slot(w.trade),delist:slot(w.delist),elevation:{...slot(w.elevation),season:target},rosterCycle:cycle});
  }
  function rosterCyclePending(phaseLabel=''){
    const wanted=normalizedDraftType(phaseLabel||rosterCyclePhaseWindow(rosterCycleState().phase)||'Pre-Season');
    return proposalCache.filter(p=>['TRADE','DELIST','ELEVATION','RENEWAL'].includes(String(p.type||'').toUpperCase())&&activeProposalStatus(p.status)&&normalizedDraftType(p.phase||'Pre-Season')===wanted);
  }
  function preSeasonRosterReady(season){
    const target=Number(season||rosterCycleTargetSeason()),snap=getScoringSnapshots()?.[String(target)]?.preSeason,cycle=rosterCycleState();
    return Boolean(snap&&Number(cycle.season)===target&&!['PRESEASON_WINDOW_OPEN','PRESEASON_DRAFT','ROOKIE_DRAFT'].includes(cycle.phase));
  }
  function rosterCycleBlocksRound(setup=getSeasonSetup()){
    const c=rosterCycleState();if(!setup?.active||Number(c.season)!==Number(setup.season))return false;
    return ['MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN','MIDSEASON_DRAFT'].includes(c.phase);
  }
  function getScoringSnapshots(){try{return JSON.parse(localStorage.getItem(SCORING_SNAPSHOTS_KEY)||'{}');}catch(_){return {};}}
  function saveScoringSnapshots(value){void persist('scoring_snapshots',value);}
  function cloneRosters(rosters){const out={};for(const [k,rows] of Object.entries(rosters||{}))out[k]=(rows||[]).map(r=>({...r}));return out;}
  function nextUnfinalizedScoringRound(){
    const setup=activeSeasonSetup(); if(!setup)return 1;
    const done=Object.keys(getSeasonResults()?.[String(currentSeason())]||{}).map(Number).filter(Number.isFinite);
    const last=done.length?Math.max(...done):Number(setup.completedThroughRound||0);
    return Math.max(1,Number(setup.currentRound||1),last+1);
  }
  function captureScoringSnapshot(stage,effectiveFromRound,seasonOverride=null){
    const season=String(Number(seasonOverride||currentSeason())),all=getScoringSnapshots();all[season]=all[season]||{};
    const key=stage==='Mid-Season'?'midSeason':'preSeason';
    all[season][key]={stage,capturedAt:new Date().toISOString(),effectiveFromRound:Number(effectiveFromRound||1),rosters:cloneRosters(effectiveRosters())};
    saveScoringSnapshots(all);return all[season][key];
  }
  function scoringSnapshotForRound(round){
    const seasonData=getScoringSnapshots()?.[String(currentSeason())]||{},candidates=[seasonData.preSeason,seasonData.midSeason].filter(Boolean).filter(x=>Number(x.effectiveFromRound||1)<=Number(round));
    if(!candidates.length)return null;return [...candidates].sort((a,b)=>Number(b.effectiveFromRound||1)-Number(a.effectiveFromRound||1))[0];
  }
  function legacyScoringEffectiveRound(action){
    // PEGS phase windows are roster periods. A Pre-Season or Mid-Season trade,
    // delisting or elevation belongs to that scoring lock even if the action was
    // approved later while testing/replaying the season. This also repairs older
    // confirmed actions that were stamped with the then-current round.
    const phase=String(action?.phase||'').toLowerCase(),seasonData=getScoringSnapshots()?.[String(currentSeason())]||{};
    if(phase.startsWith('pre')){
      const locked=Number(seasonData.preSeason?.effectiveFromRound||0);if(locked>0)return locked;
    }
    if(phase.startsWith('mid')){
      const locked=Number(seasonData.midSeason?.effectiveFromRound||0);if(locked>0)return locked;
    }
    const explicit=Number(action?.effectiveFromRound||0);if(explicit>0)return explicit;
    const actionTime=Date.parse(action?.timestamp||'');if(!Number.isFinite(actionTime))return nextUnfinalizedScoringRound();
    const locks=[seasonData.preSeason,seasonData.midSeason].filter(Boolean).map(x=>({...x,time:Date.parse(x.capturedAt||'')})).filter(x=>Number.isFinite(x.time)).sort((a,b)=>a.time-b.time);
    const nextLock=locks.find(x=>x.time>=actionTime);if(nextLock)return Number(nextLock.effectiveFromRound||1);
    const results=getSeasonResults()?.[String(currentSeason())]||{};
    const finalizedBefore=Object.entries(results).filter(([,rec])=>{const t=Date.parse(rec?.finalizedAt||'');return Number.isFinite(t)&&t<=actionTime;}).map(([r])=>Number(r)).filter(Number.isFinite);
    if(finalizedBefore.length)return Math.max(...finalizedBefore)+1;
    return nextUnfinalizedScoringRound();
  }
  function swapLegs(a){
    const ins=Array.isArray(a?.playersIn)&&a.playersIn.length?a.playersIn.map(x=>typeof x==='string'?{player:x,position:''}:{player:x?.player||'',position:x?.position||''}):(a?.playerIn?[{player:a.playerIn,position:a.playerInPosition||''}]:[]);
    const outs=Array.isArray(a?.playersOut)&&a.playersOut.length?a.playersOut.map(x=>typeof x==='string'?x:(x?.player||'')):(a?.playerOut?[a.playerOut]:[]);
    return {ins,outs};
  }
  function applySwapLegs(rows,a){
    const {ins,outs}=swapLegs(a);
    for(const leg of ins){const rec=rows.find(p=>p.player===leg.player);if(rec){rec.status='Field';if(leg.position)rec.position=String(leg.position).toUpperCase();}}
    for(const name of outs){const rec=rows.find(p=>p.player===name);if(rec)rec.status='Interchange';}
  }
  function applyScoringAction(rosters,a){
    if(a.type==='Trade'){
      for(const move of a.moves||[]){const from=rosters[move.from]||[],idx=from.findIndex(p=>p.player===move.player);if(idx>=0){const [rec]=from.splice(idx,1);(rosters[move.to]||(rosters[move.to]=[])).push(rec);}}
      for(const [teamKey,names] of Object.entries(a.conditionalDelists||{})){const remove=new Set((names||[]).filter(Boolean));if(remove.size)rosters[teamKey]=(rosters[teamKey]||[]).filter(p=>!remove.has(p.player));}
    }else if(a.type==='Rookie swap'){
      applySwapLegs(rosters[a.team]||[],a);
    }else if(a.type==='Rookie elevation'&&a.team&&a.player){
      const rows=rosters[a.team]||[],rec=rows.find(p=>p.player===a.player);if(rec){rec.contract='Main';rec.salary=Number(a.newSalary||rec.salary||0);rec.position=String(a.newPosition||rec.position||'').toUpperCase();if(a.contractEnd)rec.contractEnd=Number(a.contractEnd);if(a.listStatus)rec.status=String(a.listStatus);}
    }else if(a.type==='Delisted'&&a.team){
      const names=new Set((a.players||[a.player]).filter(Boolean));if(names.size)rosters[a.team]=(rosters[a.team]||[]).filter(p=>!names.has(p.player));
    }
  }
  function scoringActionsForRound(round){
    const allowed=new Set(['Trade','Rookie swap','Rookie elevation','Delisted']);
    return getCommissionerActions().filter(a=>a.status==='CONFIRMED'&&allowed.has(a.type)&&(!a.season||Number(a.season)===currentSeason())).map(a=>({...a,_scoringFrom:legacyScoringEffectiveRound(a)})).filter(a=>Number(a._scoringFrom)<=Number(round)).sort((a,b)=>Number(a._scoringFrom)-Number(b._scoringFrom)||String(a.timestamp||'').localeCompare(String(b.timestamp||'')));
  }
  function scoringActionTouchesTeam(action,teamKey){
    if(action.type==='Trade')return (action.moves||[]).some(m=>m.from===teamKey||m.to===teamKey);
    return action.team===teamKey;
  }
  function scoringRostersForRound(round){
    const snap=scoringSnapshotForRound(round); if(!snap)return effectiveRosters();
    const rosters=cloneRosters(snap.rosters),actions=scoringActionsForRound(round);
    for(const a of actions)applyScoringAction(rosters,a);
    return rosters;
  }
  function legacyRoundPlayer(round,name){
    const canon=canonicalPlayerName(name),roundRows=D.roundScores?.[String(round)]||{};
    for(const rows of Object.values(roundRows)){
      const rec=(rows||[]).find(p=>canonicalPlayerName(p.player)===canon);if(rec)return rec;
    }
    return null;
  }
  const SWAP_PHASES=['ROSTERS_LOCKED','MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN','POST_MIDSEASON_LOCKED','FINALS'];
  // Why Interchange Requests are closed right now ('' when they're open).
  function swapClosedReason(){
    const ph=String(rosterCycleState()?.phase||''),d=getDraftState();
    if(d?.active)return 'Interchange Requests reopen when the draft ends.';
    if(ph&&!SWAP_PHASES.includes(ph))return ph==='MIDSEASON_DRAFT'?'Interchange Requests reopen when the Mid-Season Draft ends.':"Interchange Requests open once the season's lists are locked, after the Rookie Draft.";
    return '';
  }
  function proposalWindowOpen(type,phase=''){
    const kind=String(type||'').toUpperCase(),w=getProposalWindows();
    if(kind==='SWAP')return !swapClosedReason();
    if(kind==='DRAFT_PICK'){const d=getDraftState();return Boolean(d.active)&&(!phase||String(d.type||'')===String(phase));}
    const slot=kind==='TRADE'?w.trade:kind==='DELIST'?w.delist:kind==='ELEVATION'?w.elevation:kind==='RENEWAL'?w.delist:null;
    return Boolean(slot?.open)&&(!phase||String(slot.phase||'')===String(phase));
  }


  function canonicalPlayerName(value){
    return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  }
  function normalizeAflCode(value){
    const raw=String(value||'').trim().toUpperCase();
    return AFL_NAME_TO_CODE[raw] || AFL_CLUB_TO_CODE[raw] || (AFL_CODE_SET.has(raw)?raw:'');
  }
  function legacySeasonSetup(){
    const season=Number(D.meta.season||2026),closed=Boolean(D.meta.seasonComplete||String(D.meta.seasonStatus||'').toUpperCase()==='COMPLETE');
    const rounds=Object.entries(D.roundSchedule||{}).map(([round,rec])=>({
      round:Number(round),
      aflTeamsPlaying:Number(rec.aflTeamsPlaying||rec.topPlayers||18),
      byeClubs:[],
      bankClubs:openingRoundBankingAllowed(season)?(D.openingRound?.byeBanks?.[String(round)]||[]).map(normalizeAflCode).filter(Boolean):[]
    }));
    return {active:false,status:closed?'COMPLETE':'ARCHIVED',season,currentRound:Number(D.meta.currentRound||1),completedThroughRound:Number(D.meta.completedThroughRound||D.meta.currentRound||1),
      openingRound:{enabled:openingRoundBankingAllowed(season)&&Boolean(D.openingRound?.headToHead===false),label:D.openingRound?.label||'Opening Round',participants:[]},
      aflFixtureCsv:'',rounds,pegsRegularRounds:20,pegsFixtures:(D.fixtures||[]).filter(x=>Number(x.round)<=20).map(x=>({...x})),
      finals:{enabled:true,format:'TOP4_PAGE',week1Round:21,preliminaryRound:22,grandFinalRound:23,bracket:null},liveScoringEnabled:true,updatedAt:null};
  }
  function seasonFinalsForRegularRounds(regularRounds,bracket=null){
    const regular=Math.max(1,Math.round(Number(regularRounds||20)));
    return {enabled:true,format:'TOP4_PAGE',week1Round:regular+1,preliminaryRound:regular+2,grandFinalRound:regular+3,bracket:bracket||null};
  }
  function midSeasonDraftRound(value,regularRounds){
    const regular=Math.max(2,Math.round(Number(regularRounds||20))),fallback=Math.max(1,Math.floor(regular/2));
    return Math.max(1,Math.min(regular-1,Math.round(Number(value||fallback))));
  }
  function newSeasonTemplate(previousSetup=null){
    const priorSeason=Number(previousSetup?.season||D.meta.season||2026),season=priorSeason+1,regularRounds=20;
    return {active:false,status:'SETUP',season,currentRound:1,completedThroughRound:0,openingRound:{enabled:false,label:'Opening Round (retired after 2026)',participants:[],bankDestinations:{}},aflFixtureCsv:'',aflGameCount:0,rounds:[],fixtureVerified:false,fixtureVerifiedAt:null,fixtureProviderYear:null,pegsRegularRounds:regularRounds,midSeasonDraftAfterRound:midSeasonDraftRound(null,regularRounds),pegsFixtures:generatePegsFixture(regularRounds),
      finals:seasonFinalsForRegularRounds(regularRounds),liveScoringEnabled:true,updatedAt:null};
  }
  function normalizeSeasonSetup(value){
    const x=value&&typeof value==='object'?JSON.parse(JSON.stringify(value)):legacySeasonSetup(),season=Number(x.season||D.meta.season||2026),staticSeason=Number(D.meta.season||2026);
    x.season=season;
    x.pegsRegularRounds=Math.max(1,Math.round(Number(x.pegsRegularRounds||20)));
    x.midSeasonDraftAfterRound=midSeasonDraftRound(x.midSeasonDraftAfterRound,x.pegsRegularRounds);
    x.finals=seasonFinalsForRegularRounds(x.pegsRegularRounds,x.finals?.bracket||null);
    x.fixtureVerified=Boolean(x.fixtureVerified);
    if(Boolean(D.meta.seasonComplete)&&season===staticSeason){
      x.active=false;x.status='COMPLETE';x.currentRound=Number(D.meta.currentRound||23);x.completedThroughRound=Number(D.meta.completedThroughRound||D.meta.currentRound||23);
    }
    if(!openingRoundBankingAllowed(season)){
      x.openingRound={...(x.openingRound||{}),enabled:false,label:'Opening Round (retired after 2026)',participants:[],bankDestinations:{},suggestedBankDestinations:{}};
      x.rounds=(x.rounds||[]).map(r=>({...r,bankClubs:[]}));
    }
    return x;
  }
  function getSeasonSetup(){
    try { const x=JSON.parse(localStorage.getItem(SEASON_SETUP_KEY)||'null'); return normalizeSeasonSetup(x&&typeof x==='object'?x:legacySeasonSetup()); } catch(_){ return normalizeSeasonSetup(legacySeasonSetup()); }
  }
  function saveSeasonSetup(value){ const clean=normalizeSeasonSetup(value); void persist('season_setup',clean); return clean; }
  function getSeasonResults(){
    try { return JSON.parse(localStorage.getItem(SEASON_RESULTS_KEY)||'{}'); } catch(_){ return {}; }
  }
  // v15: finalised rounds are saved with captureRoundResult() as one server step.
  function saveSeasonResults(value){ localStorage.setItem(SEASON_RESULTS_KEY,JSON.stringify(value)); }
  function getLiveFeed(){
    try { return JSON.parse(localStorage.getItem(LIVE_FEED_KEY)||'{}'); } catch(_){ return {}; }
  }
  function saveLiveFeed(value,{share=true}={}){ void persist('live_feed',value,{share,force:true}); }
  function getOpeningBank(){ try { return JSON.parse(localStorage.getItem(OPENING_BANK_KEY)||'{}'); } catch(_){ return {}; } }
  function saveOpeningBank(value){ void persist('opening_bank',value); }
  function activeSeasonSetup(){ const x=getSeasonSetup(); return x&&x.active?x:null; }
  function completedDynamicSeasonSetup(){
    const x=getSeasonSetup(),staticSeason=Number(D.meta.season||2026);
    return x&&!x.active&&String(x.status||'').toUpperCase()==='COMPLETE'&&Number(x.season||0)>staticSeason?x:null;
  }
  function seasonDisplaySetup(){ return activeSeasonSetup()||completedDynamicSeasonSetup(); }
  function currentSeason(){ return Number(seasonDisplaySetup()?.season||D.meta.season||2026); }
  function effectiveCurrentRound(){ return Number(seasonDisplaySetup()?.currentRound||D.meta.currentRound||1); }
  function finalsConfig(setup=activeSeasonSetup()||getSeasonSetup()){
    const regular=Number(setup?.pegsRegularRounds||20),f=setup?.finals||{};
    return {enabled:f.enabled!==false,format:'TOP4_PAGE',week1Round:Number(f.week1Round||regular+1),preliminaryRound:Number(f.preliminaryRound||regular+2),grandFinalRound:Number(f.grandFinalRound||regular+3),bracket:f.bracket||null};
  }
  function finalsResult(round,home,away){
    if(!home||!away)return null;
    const rec=getSeasonResults()?.[String(currentSeason())]?.[String(round)],hs=Number(rec?.teamScores?.[home]),as=Number(rec?.teamScores?.[away]);
    if(!Number.isFinite(hs)||!Number.isFinite(as)||hs===as)return null;
    return {homeScore:hs,awayScore:as,winner:hs>as?home:away,loser:hs>as?away:home};
  }
  function calculatedFinalsBracket(setup=activeSeasonSetup()||getSeasonSetup()){
    const f=finalsConfig(setup),b=f.bracket;if(!f.enabled||!b?.seeds?.length)return b||null;
    const seeds=b.seeds,qf={round:f.week1Round,home:seeds[0],away:seeds[1],label:'Qualifying Final'},ef={round:f.week1Round,home:seeds[2],away:seeds[3],label:'Elimination Final'};
    const qr=finalsResult(qf.round,qf.home,qf.away),er=finalsResult(ef.round,ef.home,ef.away);
    const pf={round:f.preliminaryRound,home:qr?.loser||null,away:er?.winner||null,label:'Preliminary Final'};
    const pr=finalsResult(pf.round,pf.home,pf.away);
    const gf={round:f.grandFinalRound,home:qr?.winner||null,away:pr?.winner||null,label:'Grand Final'};
    return {...b,qf,ef,pf,gf};
  }
  function effectiveFinals(){
    const setup=seasonDisplaySetup();
    if(!setup)return (D.finals||[]).map((x,i)=>{const base={...x,label:Number(x.round)===23?'Grand Final':Number(x.round)===22?'Preliminary Final':i===0?'Qualifying Final':'Elimination Final'};if(!hasScoreCorrections()||!x.home||!x.away)return base;const homeScore=calcTeamRound(Number(x.round),x.home).actual,awayScore=calcTeamRound(Number(x.round),x.away).actual;return {...base,homeScore,awayScore,winner:homeScore>awayScore?x.home:awayScore>homeScore?x.away:null};});
    const b=calculatedFinalsBracket(setup); if(!b)return [];
    return [b.qf,b.ef,b.pf,b.gf].filter(x=>x?.home).map(x=>{const r=x.away?finalsResult(x.round,x.home,x.away):null;return {...x,homeScore:r?.homeScore,awayScore:r?.awayScore,winner:r?.winner};});
  }
  function roundLabel(round){
    const n=Number(round),f=finalsConfig();
    const context=seasonDisplaySetup();
    if(context?.finals?.enabled!==false){if(n===f.week1Round)return 'Finals Week 1';if(n===f.preliminaryRound)return 'Preliminary Final';if(n===f.grandFinalRound)return 'Grand Final';}
    if(!context){if(n===23)return 'Grand Final';if(n===22)return 'Preliminary Final';if(n===21)return 'Finals Week 1';}
    return `Round ${n}`;
  }
  function effectiveFixtures(){
    const x=seasonDisplaySetup(); if(!x)return D.fixtures;
    const regular=Array.isArray(x.pegsFixtures)?x.pegsFixtures:[];
    const finals=effectiveFinals().filter(f=>f.away).map(f=>({round:Number(f.round),home:f.home,away:f.away,finalType:f.label}));
    return [...regular,...finals];
  }
  function effectiveRoundRecord(round){
    const x=activeSeasonSetup();
    const found=x?.rounds?.find(r=>Number(r.round)===Number(round));
    if(found)return found;
    if(x)return {round:Number(round),aflTeamsPlaying:18,byeClubs:[],bankClubs:[]};
    const rec=D.roundSchedule?.[String(round)]||{};
    return {round:Number(round),aflTeamsPlaying:Number(rec.aflTeamsPlaying||rec.topPlayers||D.meta.topPlayersDefault||18),byeClubs:[],bankClubs:(D.openingRound?.byeBanks?.[String(round)]||[]).map(normalizeAflCode).filter(Boolean)};
  }
  function playerPoolRecord(name){ return D.playerPool.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(name)); }
  function baselineProjection(name,fallback=0){
    const p=playerPoolRecord(name); if(!p)return Number(fallback||0);
    const vals=[Number(p.average||0),Number(p.last5||0),Number(p.last3||0)].filter(v=>v>0);
    if(!vals.length)return Number(fallback||0);
    if(vals.length===3)return vals[0]*0.5+vals[1]*0.3+vals[2]*0.2;
    return vals.reduce((a,b)=>a+b,0)/vals.length;
  }
  function feedPlayer(name,club=''){
    const feed=getLiveFeed(); if(Number(feed.season)!==currentSeason()||Number(feed.round)!==effectiveCurrentRound())return null;
    return feedRecordFor(name,club,feed);
  }
  function roundFinalized(round){ return getSeasonResults()?.[String(currentSeason())]?.[String(round)]||null; }

  function applyOpeningBankDestinations(parsed,mapping=null){
    const base=parsed||{games:[],rounds:[],openingRound:{enabled:false,label:'Opening Round',participants:[]}};
    const op=base.openingRound||{enabled:false,label:'Opening Round',participants:[]};
    const suggested=op.suggestedBankDestinations||{};
    const chosen={};
    for(const club of op.participants||[]){
      const raw=mapping&&Object.prototype.hasOwnProperty.call(mapping,club)?mapping[club]:suggested[club];
      const round=Number(raw||0);
      if(Number.isInteger(round)&&round>0)chosen[club]=round;
    }
    const rounds=(base.rounds||[]).map(r=>({...r,bankClubs:Object.entries(chosen).filter(([,rd])=>Number(rd)===Number(r.round)).map(([club])=>club)}));
    return {...base,rounds,openingRound:{...op,bankDestinations:chosen}};
  }
  function applySeasonFixtureRules(parsed,season){
    const base=parsed||{games:[],rounds:[],openingRound:{enabled:false,label:'Opening Round',participants:[]}};
    if(openingRoundBankingAllowed(season))return base;
    return {...base,games:(base.games||[]).filter(g=>g.round!=='OR'),rounds:(base.rounds||[]).map(r=>({...r,bankClubs:[]})),openingRound:{...(base.openingRound||{}),enabled:false,label:'Opening Round (retired after 2026)',participants:[],bankDestinations:{},suggestedBankDestinations:{}}};
  }
  function parseAflFixtureCsv(text){
    const games=[],lines=String(text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    for(const line of lines){
      if(/^round\s*,/i.test(line))continue;
      const bits=line.split(/[,\t;]/).map(x=>x.trim()).filter((_,i)=>i<3);
      if(bits.length<3)continue;
      let token=bits[0].toUpperCase().replace(/ROUND\s*/,'').trim();
      const home=normalizeAflCode(bits[1]),away=normalizeAflCode(bits[2]); if(!home||!away||home===away)continue;
      const round=(token==='OR'||token==='OPENING'||token==='OPENING ROUND'||token==='0')?'OR':Number(token);
      if(round!=='OR'&&!Number.isInteger(round))continue;
      games.push({round,home,away});
    }
    const openingGames=games.filter(g=>g.round==='OR');
    const openingParticipants=[...new Set(openingGames.flatMap(g=>[g.home,g.away]))];
    const numeric=[...new Set(games.filter(g=>g.round!=='OR').map(g=>Number(g.round)))].sort((a,b)=>a-b);
    if(!games.length)return {games:[],rounds:[],openingRound:{enabled:false,label:'Opening Round',participants:[],bankDestinations:{},suggestedBankDestinations:{}}};
    const maxRound=numeric.length?Math.max(...numeric):0;
    const rounds=Array.from({length:maxRound},(_,i)=>{
      const round=i+1,participants=[...new Set(games.filter(g=>g.round===round).flatMap(g=>[g.home,g.away]))];
      const byeClubs=participants.length?AFL_TEAMS.map(x=>x[0]).filter(c=>!participants.includes(c)):[];
      return {round,aflTeamsPlaying:participants.length||18,byeClubs,bankClubs:[]};
    });
    const suggestedBankDestinations={};
    for(const club of openingParticipants){
      const bye=rounds.find(r=>(r.byeClubs||[]).includes(club));
      if(bye)suggestedBankDestinations[club]=Number(bye.round);
    }
    return applyOpeningBankDestinations({games,rounds,openingRound:{enabled:openingGames.length>0,label:'Opening Round',participants:openingParticipants,suggestedBankDestinations}},suggestedBankDestinations);
  }
  function fixtureCsvFromRetrievedGames(games){
    return (games||[]).filter(g=>!Number(g.is_final||0)).map(g=>{
      const rn=String(g.roundname||'').toUpperCase(),rawRound=Number(g.round);
      const token=(rawRound===0||rn.includes('OPENING ROUND'))?'OR':rawRound;
      const home=normalizeAflCode(g.hteam||g.home||''),away=normalizeAflCode(g.ateam||g.away||'');
      return home&&away&&token!==null&&token!==undefined?`${token},${home},${away}`:'';
    }).filter(Boolean).join('\n');
  }
  function openingRoundMappingControls(setup){
    if(!openingRoundBankingAllowed(setup?.season))return '<div class="notice"><strong>Opening Round banking retired after 2026.</strong> In bye rounds, PEGS simply counts the same number of player scores as AFL clubs playing that round.</div>';
    const op=setup?.openingRound;
    if(!op?.enabled||!(op.participants||[]).length)return '<div class="notice"><strong>No Opening Round detected.</strong> No score-bank mapping is required.</div>';
    const chosen=op.bankDestinations||{},suggested=op.suggestedBankDestinations||{};
    return `<div class="or-map-grid">${(op.participants||[]).map(club=>{
      const available=(setup.rounds||[]).filter(r=>(r.byeClubs||[]).includes(club));
      const selected=Number(chosen[club]||suggested[club]||0);
      const opts=[`<option value="0" ${!selected?'selected':''}>Do not bank</option>`,...available.map(r=>`<option value="${r.round}" ${Number(r.round)===selected?'selected':''}>Round ${r.round} · ${club} bye</option>`)].join('');
      return `<label class="or-map-card"><span>${club}</span><small>Use this club's Opening Round player scores in:</small><select class="select or-bank-round" data-or-club="${club}">${opts}</select></label>`;
    }).join('')}</div>`;
  }
  function readOpeningRoundMapping(setup){
    if(!openingRoundBankingAllowed(setup?.season))return applySeasonFixtureRules(setup,setup?.season);
    const mapping={};
    document.querySelectorAll('.or-bank-round').forEach(el=>{const round=Number(el.value||0);if(round>0)mapping[String(el.dataset.orClub||'')]=round;});
    return applyOpeningBankDestinations(setup,mapping);
  }
  async function retrieveAflFixtureForSeason(year){
    if(!backendConfigured())throw new Error('Configure the free shared backend first. Fixture retrieval runs through the PEGS server function so league visitors do not query the source directly.');
    const fn=CONFIG.aflFixtureFunction||'afl-fixture-sync';
    const url=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}?season=${Number(year)}`;
    const res=await fetch(url,{headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+(backendToken()||commissionerBackendToken()||CONFIG.supabaseAnonKey)}});
    if(!res.ok){let msg='Fixture retrieval failed.';try{const x=await res.json();msg=x.error||x.message||msg;}catch(_){msg=await res.text()||msg;}throw new Error(msg);}
    const payload=await res.json();
    const csv=String(payload.csv||fixtureCsvFromRetrievedGames(payload.games||[]));
    if(!csv.trim())throw new Error(`No home-and-away AFL fixture was returned for ${year}. It may not be published yet.`);
    return {...payload,csv};
  }
  function pegsFixtureCsv(fixtures){ return (fixtures||[]).map(f=>`${f.round},${f.home},${f.away}`).join('\n'); }
  function parsePegsFixtureCsv(text){
    const out=[]; for(const line of String(text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
      if(/^round\s*,/i.test(line))continue; const bits=line.split(/[,\t;]/).map(x=>x.trim()); if(bits.length<3)continue;
      const round=Number(String(bits[0]).replace(/round\s*/i,'')),home=String(bits[1]).toUpperCase(),away=String(bits[2]).toUpperCase();
      if(Number.isInteger(round)&&teamMap[home]&&teamMap[away]&&home!==away)out.push({round,home,away});
    } return out;
  }
  function generatePegsFixture(roundCount=20){
    const teams=D.teams.map(t=>t.key),n=teams.length,cycle=n-1; if(n%2)return [];
    const rounds=[]; let arr=[...teams];
    const cyclePairs=[];
    for(let r=0;r<cycle;r++){
      const pairs=[]; for(let i=0;i<n/2;i++){let a=arr[i],b=arr[n-1-i]; if((r+i)%2) [a,b]=[b,a]; pairs.push([a,b]);}
      cyclePairs.push(pairs); arr=[arr[0],arr[n-1],...arr.slice(1,n-1)];
    }
    for(let r=0;r<Number(roundCount||20);r++) cyclePairs[r%cycle].forEach(([home,away])=>rounds.push({round:r+1,home,away}));
    return rounds;
  }
  function validatePegsFixture(fixtures,roundCount){
    const errors=[]; for(let r=1;r<=Number(roundCount||0);r++){
      const fs=fixtures.filter(x=>Number(x.round)===r),seen=[]; fs.forEach(f=>seen.push(f.home,f.away));
      if(fs.length!==D.teams.length/2)errors.push(`Round ${r} has ${fs.length} matchups; expected ${D.teams.length/2}.`);
      if(new Set(seen).size!==seen.length)errors.push(`Round ${r} contains a team more than once.`);
    } return errors;
  }

  function getLocalProposals() {
    try { return JSON.parse(localStorage.getItem(PROPOSALS_KEY) || '[]'); } catch (_) { return []; }
  }
  function saveLocalProposals(value) { localStorage.setItem(PROPOSALS_KEY, JSON.stringify(value)); proposalCache = value; }
  function normalizeProposal(row) {
    if (!row) return null;
    return {
      id: row.id ?? row.local_id ?? '',
      createdAt: row.created_at || row.createdAt || new Date().toISOString(),
      type: row.type || '',
      phase: row.phase || '',
      proposerTeam: row.proposer_team || row.proposerTeam || '',
      counterpartyTeam: row.counterparty_team || row.counterpartyTeam || '',
      payload: row.payload || {},
      status: row.status || 'PENDING',
      commissionerNote: row.commissioner_note || row.commissionerNote || '',
      decidedAt: row.decided_at || row.decidedAt || null,
      counterpartyDecidedAt: row.counterparty_decided_at || row.counterpartyDecidedAt || null,
      counterpartyUserId: row.counterparty_user_id || row.counterpartyUserId || null
    };
  }
  async function syncProposals() {
    if (!backendConfigured()) { proposalCache = getLocalProposals(); return proposalCache; }
    try {
      const rows = await backendFetch('/rest/v1/pegs_proposals?select=*&order=created_at.desc&limit=250');
      proposalCache = (rows || []).map(normalizeProposal).filter(Boolean);
    } catch (e) { console.warn('Proposal sync unavailable', e); }
    return proposalCache;
  }
  // Waiting trades / Interchange Requests holding any of these players (my side only).
  function requestsHolding(teamKey,names){
    const want=new Set((names||[]).map(canonicalPlayerName)),me=String(teamKey||'').toUpperCase(),out=[];
    for(const p of proposalCache){
      if(!activeProposalStatus(p.status)||!['TRADE','SWAP'].includes(String(p.type).toUpperCase()))continue;
      const proposer=String(p.proposerTeam||'').toUpperCase(),counter=String(p.counterpartyTeam||'').toUpperCase(),x=p.payload||{};
      if(proposer!==me&&!(p.type==='TRADE'&&counter===me))continue;
      let mine=[];
      if(p.type==='SWAP'){const l=swapPayloadLegs(x);mine=[...l.ins.map(i=>i.player),...l.outs];}
      else if(proposer===me)mine=[...(x.assetsA?.players||[]),...(x.conditionalDelistsA||[])];
      else mine=[...(x.assetsB?.players||[]),...(x.conditionalDelistsB||[])];
      const held=[...new Set(mine.filter(n=>typeof n==='string'&&want.has(canonicalPlayerName(n))))];
      if(held.length)out.push({id:p.id,type:p.type,status:String(p.status).toUpperCase(),other:proposer===me?counter:proposer,iProposed:proposer===me,held});
    }
    return out;
  }
  function holdingLabel(h){
    if(h.type==='SWAP')return 'your Interchange Request';
    const who=team(h.other)?.name||h.other;
    if(h.status==='AWAITING_COMMISSIONER')return `your agreed trade with ${who}`;
    return h.iProposed?`your trade offer to ${who}`:`${who}'s trade offer to you`;
  }
  function confirmIrreversible({title,body,confirmLabel}){
    return new Promise(resolve=>{
      let d=document.getElementById('irreversible-dialog');
      if(!d){d=document.createElement('dialog');d.id='irreversible-dialog';d.className='commissioner-dialog irreversible-dialog';d.setAttribute('aria-labelledby','irreversible-title');document.body.appendChild(d);}
      d.innerHTML=`<div class="dialog-head"><div><span class="eyebrow">This can't be reversed</span><h2 id="irreversible-title">${esc(title)}</h2></div></div><div class="commissioner-body">${body}<div class="button-row irreversible-actions"><button type="button" class="secondary-button" data-irreversible="no">Cancel</button><button type="button" class="primary-button danger-action" data-irreversible="yes">${esc(confirmLabel)}</button></div></div>`;
      let settled=false;const done=v=>{if(settled)return;settled=true;if(d.open)d.close();resolve(v);};
      d.querySelector('[data-irreversible="no"]').addEventListener('click',()=>done(false));
      d.querySelector('[data-irreversible="yes"]').addEventListener('click',()=>done(true));
      d.addEventListener('cancel',e=>{e.preventDefault();done(false);},{once:true});
      d.showModal();d.querySelector('[data-irreversible="no"]').focus();
    });
  }
  async function submitProposal(proposal) {
    const row = normalizeProposal({...proposal, createdAt:new Date().toISOString()});
    if(row.type==='TRADE'&&!proposalWindowOpen('TRADE',row.phase))throw new Error('The Commissioner has closed trading submissions.');
    if(row.type==='DELIST'&&!proposalWindowOpen('DELIST',row.phase))throw new Error('The Commissioner has closed delisting submissions.');
    if(row.type==='ELEVATION'&&!proposalWindowOpen('ELEVATION',row.phase))throw new Error('The Commissioner has closed rookie elevation submissions.');
    if(row.type==='RENEWAL'&&(!proposalWindowOpen('RENEWAL',row.phase)||normalizedDraftType(row.phase)!=='Pre-Season'))throw new Error('Contract renewals are only available during the Preseason Roster Window.');
    if(row.type==='DRAFT_PICK'&&!proposalWindowOpen('DRAFT_PICK',row.phase))throw new Error('The draft is not currently open.');
    if (!backendConfigured()) {
      row.status=row.type==='TRADE'?'AWAITING_COUNTERPARTY':'AWAITING_COMMISSIONER';
      row.id = 'local-' + Date.now() + '-' + Math.random().toString(36).slice(2,8);
      const all = [row, ...getLocalProposals()]; saveLocalProposals(all); return row;
    }
    if(!teamLoggedIn())throw new Error('Team login required.');
    const out=await backendFetch('/rest/v1/rpc/pegs_submit_team_proposal',{method:'POST',body:JSON.stringify({p_type:row.type,p_phase:row.phase||'',p_counterparty_team:row.counterpartyTeam||null,p_payload:row.payload||{}})});
    if(out&&out.applied){await syncFromServer({force:true}).catch(()=>{});await syncProposals();updateSessionUI();void flushNotifications(true);return out;}
    await syncProposals(); updateSessionUI(); void flushNotifications(true); return normalizeProposal(out);
  }

  async function decideProposal(id,status,note='') {
    if (!backendConfigured()) {
      const all=getLocalProposals().map(p=>String(p.id)===String(id)?{...p,status,commissionerNote:note,decidedAt:new Date().toISOString()}:p);
      saveLocalProposals(all); return;
    }
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    if(status!=='REJECTED')throw new Error('Internal: approvals are saved together with the change they approve.');
    await commissionerRpc('pegs_reject_proposal',{p_proposal_id:Number(id),p_note:note||''});
    await syncProposals();
  }
  async function respondTrade(id,accept){
    if(!teamLoggedIn())throw new Error('Team login required.');
    const proposal=proposalCache.find(p=>String(p.id)===String(id));
    if(accept&&proposal&&!proposalWindowOpen('TRADE',proposal.phase||'Pre-Season'))throw new Error('This trade expired when the roster window closed.');
    const out=await backendFetch('/rest/v1/rpc/pegs_respond_trade',{method:'POST',body:JSON.stringify({p_proposal_id:Number(id),p_accept:Boolean(accept)})});
    await syncProposals();updateSessionUI();void flushNotifications(true);return normalizeProposal(out);
  }


  function backendConfigured() { return Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey); }
  function backendToken() { return authStore().getItem(BACKEND_TOKEN_KEY) || ''; }
  function backendRefreshToken(){return authStore().getItem(BACKEND_REFRESH_KEY)||'';}
  function commissionerBackendToken(){return sessionStorage.getItem(COMM_BACKEND_TOKEN_KEY)||'';}
  function commissionerBackendRefreshToken(){return sessionStorage.getItem(COMM_BACKEND_REFRESH_KEY)||'';}
  function identity(){return currentIdentity&&typeof currentIdentity==='object'?currentIdentity:{role:'public'};}
  function setIdentity(value){currentIdentity=value||{role:'public'};authStore().setItem(IDENTITY_KEY,JSON.stringify(currentIdentity));updateSessionUI();}
  function clearBackendSession(){for(const st of [sessionStorage,localStorage]){st.removeItem(BACKEND_TOKEN_KEY);st.removeItem(BACKEND_REFRESH_KEY);st.removeItem(IDENTITY_KEY);}localStorage.removeItem(REMEMBER_KEY);currentIdentity={role:'public'};transactionScope='mine';updateSessionUI();}
  function clearCommissionerSession(){sessionStorage.removeItem(COMM_BACKEND_TOKEN_KEY);sessionStorage.removeItem(COMM_BACKEND_REFRESH_KEY);sessionStorage.removeItem(COMM_SESSION_KEY);matchupScoreEditOpen=false;updateSessionUI();}
  function dismissDialog(dialog){
    if(!dialog)return;
    try{if(dialog.open)dialog.close();}catch(_){/* fall through to attribute cleanup */}
    if(dialog.open||dialog.hasAttribute('open'))dialog.removeAttribute('open');
  }
  async function refreshSessionToken(mode='team'){
    const commissioner=mode==='commissioner',store=commissioner?sessionStorage:authStore();
    const run=async()=>{
      const refresh=commissioner?commissionerBackendRefreshToken():backendRefreshToken();if(!refresh)return false;
      const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:refresh})});
      if(!res.ok){if(commissioner)clearCommissionerSession();else clearBackendSession();return false;}
      const data=await res.json();
      store.setItem(commissioner?COMM_BACKEND_TOKEN_KEY:BACKEND_TOKEN_KEY,data.access_token||'');
      if(data.refresh_token)store.setItem(commissioner?COMM_BACKEND_REFRESH_KEY:BACKEND_REFRESH_KEY,data.refresh_token);
      return true;
    };
    // One refresh at a time across tabs, so a rotated refresh token is never re-used.
    return navigator.locks?.request?navigator.locks.request('pegs-auth-refresh',run):run();
  }
  async function refreshBackendToken(){return refreshSessionToken('team');}
  function backendErrorText(raw,status=0) {
    const text=String(raw||'').trim();
    if(!text)return 'HTTP '+status;
    try{
      const x=JSON.parse(text);
      const parts=[x.message,x.details,x.hint].filter(Boolean);
      const code=x.code?` [${x.code}]`:'';
      return (parts.join(' - ')||text)+code;
    }catch(_){return text;}
  }
  async function backendFetch(path, options={}, retry=true, authMode='auto') {
    const commissioner=authMode==='commissioner'||(authMode==='auto'&&!backendToken()&&commissionerLoggedIn());
    let token=commissioner?commissionerBackendToken():backendToken();
    const refresh=commissioner?commissionerBackendRefreshToken():backendRefreshToken();
    if(!token&&refresh&&await refreshSessionToken(commissioner?'commissioner':'team'))token=commissioner?commissionerBackendToken():backendToken();
    const headers={apikey:CONFIG.supabaseAnonKey,'Content-Type':'application/json',...(options.headers||{})};
    if(String(path).startsWith('/rest/v1/'))headers['x-pegs-version']=APP_VERSION;
    headers.Authorization='Bearer '+(token||CONFIG.supabaseAnonKey);
    const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+path,{...options,headers});
    if(res.status===401&&retry&&refresh&&await refreshSessionToken(commissioner?'commissioner':'team'))return backendFetch(path,options,false,authMode);
    if(!res.ok){const raw=await res.text();throw new Error(backendErrorText(raw,res.status));}
    return res.status===204 ? null : res.json();
  }
  async function commissionerFetch(path,options={},retry=true){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    return backendFetch(path,options,retry,'commissioner');
  }
  async function backendWhoAmIWithToken(token){
    const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/rest/v1/rpc/pegs_whoami',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}'});
    if(!res.ok)throw new Error('Could not verify this login.');
    return await res.json();
  }
  async function authenticateBackend(email,password){
    const attempt=pw=>fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});
    // Passwords are case-sensitive; older generated passwords were all capitals,
    // so a lower-case attempt at one of those is retried in capitals.
    let res=await attempt(password);
    if(!res.ok&&res.status===400&&password!==password.toUpperCase())res=await attempt(password.toUpperCase());
    if(res.status===429)throw new Error('Too many login attempts. Wait a minute and try again.');
    if(!res.ok) throw new Error('Login failed. Check the username/password and try again.');
    const data=await res.json(),token=data.access_token||'';if(!token)throw new Error('Login failed. No access token was returned.');
    const who=await backendWhoAmIWithToken(token);return {data,who};
  }
  async function refreshIdentity(){
    if(!backendConfigured()||!backendToken()){setIdentity({role:'public'});return currentIdentity;}
    try{
      const who=await backendFetch('/rest/v1/rpc/pegs_whoami',{method:'POST',body:'{}'});
      // Seamlessly migrate a v14.1p Commissioner-only session into the new
      // independent Commissioner credential slot, freeing the normal slot for a team login.
      if(String(who?.role||'').toLowerCase()==='commissioner'){
        const token=backendToken(),refresh=backendRefreshToken();
        if(token)sessionStorage.setItem(COMM_BACKEND_TOKEN_KEY,token);
        if(refresh)sessionStorage.setItem(COMM_BACKEND_REFRESH_KEY,refresh);
        sessionStorage.setItem(COMM_SESSION_KEY,'1');
        clearBackendSession();
        return currentIdentity;
      }
      setIdentity(who||{role:'unknown'});return currentIdentity;
    }catch(e){clearBackendSession();return currentIdentity;}
  }
  async function refreshCommissionerSession(){
    if(!backendConfigured())return sessionStorage.getItem(COMM_SESSION_KEY)==='1';
    if(!commissionerBackendToken()&&!commissionerBackendRefreshToken()){sessionStorage.removeItem(COMM_SESSION_KEY);return false;}
    try{
      const who=await backendFetch('/rest/v1/rpc/pegs_whoami',{method:'POST',body:'{}'},true,'commissioner');
      if(String(who?.role||'').toLowerCase()!=='commissioner')throw new Error('Not a Commissioner session.');
      sessionStorage.setItem(COMM_SESSION_KEY,'1');return true;
    }catch(_){clearCommissionerSession();return false;}
  }
  async function backendLogin(email,password,expectedRole='team') {
    const {data,who}=await authenticateBackend(email,password);
    if(expectedRole&&who.role!==expectedRole)throw new Error(expectedRole==='commissioner'?'This account is not the Commissioner account.':'This is not an active team account.');
    authStore().setItem(BACKEND_TOKEN_KEY,data.access_token||'');authStore().setItem(BACKEND_REFRESH_KEY,data.refresh_token||'');setIdentity(who||{role:'unknown'});return data;
  }
  async function commissionerBackendLogin(email,password){
    const {data,who}=await authenticateBackend(email,password),role=String(who?.role||'').toLowerCase();
    if(role!=='commissioner')throw new Error('This account is not the Commissioner account.');
    sessionStorage.setItem(COMM_BACKEND_TOKEN_KEY,data.access_token||'');sessionStorage.setItem(COMM_BACKEND_REFRESH_KEY,data.refresh_token||'');
    sessionStorage.setItem(COMM_SESSION_KEY,'1');updateSessionUI();return data;
  }
  async function commissionerAccessToken(){
    let token=commissionerBackendToken();
    if(!token&&commissionerBackendRefreshToken()&&await refreshSessionToken('commissioner'))token=commissionerBackendToken();
    if(!token)throw new Error('Commissioner login required.');return token;
  }
  async function verifyCommissionerPassword(password){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const pw=String(password||'');if(!pw)throw new Error('Enter the Commissioner password.');
    if(!backendConfigured()){
      const expected=localStorage.getItem(COMM_PIN_KEY)||'';if(!expected)throw new Error('No local Commissioner password is configured.');
      if(await hashPin(pw)!==expected)throw new Error('Incorrect Commissioner password.');
      return true;
    }
    const email=String(CONFIG.commissionerEmail||'').trim();if(!email)throw new Error('Commissioner email is not configured.');
    const base=CONFIG.supabaseUrl.replace(/\/$/,'');
    const authRes=await fetch(base+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});
    if(!authRes.ok)throw new Error('Incorrect Commissioner password.');
    const auth=await authRes.json(),token=auth.access_token||'';if(!token)throw new Error('Commissioner password verification failed.');
    const whoRes=await fetch(base+'/rest/v1/rpc/pegs_whoami',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}'});
    if(!whoRes.ok)throw new Error('Commissioner password verification failed.');
    const who=await whoRes.json();if(String(who?.role||'').toLowerCase()!=='commissioner')throw new Error('This password is not for the Commissioner account.');
    return true;
  }
  // v14.7.5 archive model: PEGS creates automatic archives only when a round
  // is formally finalised. All other Commissioner changes are covered by the
  // single manual archive action in Data & Recovery.
  function cancelPendingAutoBackup(){if(autoBackupTimer){clearTimeout(autoBackupTimer);autoBackupTimer=null;}autoBackupKeys.clear();}
  function queueAutoBackup(){ /* intentionally disabled - round finalisation owns automatic archiving */ }
  function commissionerLoggedIn() { return backendConfigured() ? sessionStorage.getItem(COMM_SESSION_KEY)==='1'&&Boolean(commissionerBackendToken()||commissionerBackendRefreshToken()) : sessionStorage.getItem(COMM_SESSION_KEY)==='1'; }
  function teamLoggedIn(){return backendConfigured()&&identity().role==='team'&&Boolean(identity().teamKey);}
  function loggedTeamKey(){return teamLoggedIn()?String(identity().teamKey||'').toUpperCase():'';}
  function teamAuthEmail(teamKey){const t=team(teamKey);return `${String(t.owner||teamKey).toLowerCase().replace(/[^a-z0-9]+/g,'')}@pegs.local`;}
  function rememberedTeamLogin(){
    try{
      const value=JSON.parse(localStorage.getItem(REMEMBERED_TEAM_LOGIN_KEY)||'null');
      // v15: older versions stored the password itself here. Remove it.
      if(value&&value.password!==undefined)localStorage.setItem(REMEMBERED_TEAM_LOGIN_KEY,JSON.stringify({teamKey:value.teamKey||''}));
      if(!value||!teamMap[String(value.teamKey||'').toUpperCase()])return null;
      return {teamKey:String(value.teamKey).toUpperCase(),password:''};
    }catch(_){return null;}
  }
  function saveRememberedTeamLogin(teamKey,password,remember){
    localStorage.setItem(REMEMBERED_TEAM_LOGIN_KEY,JSON.stringify({teamKey:String(teamKey||'').toUpperCase()}));
    setKeepSignedIn(Boolean(remember));
  }
  function siteAccessGranted(){return teamLoggedIn()||commissionerLoggedIn();}
  function setAccessStatus(message='',kind=''){
    if(!accessStatus)return;
    accessStatus.textContent=String(message||'');
    accessStatus.classList.toggle('is-error',kind==='error');
    accessStatus.classList.toggle('is-success',kind==='success');
  }
  let accessAuthTimers=[];
  function clearAccessAuthTimers(){accessAuthTimers.forEach(t=>clearTimeout(t));accessAuthTimers=[];}
  function setAuthStep(index,state=''){
    const el=accessAuthSteps[index];if(!el)return;
    el.classList.remove('is-active','is-complete');
    if(state)el.classList.add(`is-${state}`);
  }
  function beginAccessAuthenticationStage(){
    clearAccessAuthTimers();
    accessGate?.classList.add('is-authenticating');
    accessAuthSteps.forEach((_,i)=>setAuthStep(i,''));
    setAuthStep(0,'active');
    accessAuthTimers.push(setTimeout(()=>{setAuthStep(0,'complete');setAuthStep(1,'active');},260));
    accessAuthTimers.push(setTimeout(()=>{setAuthStep(1,'complete');setAuthStep(2,'active');},600));
  }
  async function finishAccessAuthenticationStage(success=true,startedAt=performance.now()){
    const elapsed=performance.now()-startedAt;
    if(success&&elapsed<600)await new Promise(r=>setTimeout(r,600-elapsed));
    clearAccessAuthTimers();
    if(success){setAuthStep(0,'complete');setAuthStep(1,'complete');setAuthStep(2,'complete');await new Promise(r=>setTimeout(r,170));}
    else accessGate?.classList.remove('is-authenticating');
  }
  function populateAccessGate(){
    if(!accessTeamSelect)return;
    const saved=rememberedTeamLogin();
    accessTeamSelect.innerHTML=D.teams.map(t=>`<option value="${esc(t.key)}">${esc(t.owner)} · ${esc(t.name)}</option>`).join('');
    accessTeamSelect.value=saved?.teamKey||D.teams[0]?.key||'';
    if(accessPasswordInput)accessPasswordInput.value='';
    if(accessRememberInput)accessRememberInput.checked=Boolean(localStorage.getItem('pegs-keep-signed-in-v15'));
    if(!backendConfigured()){
      if(accessLoginButton)accessLoginButton.disabled=true;
      setAccessStatus('Team Login needs the configured PEGS league server.','error');
    }else{
      if(accessLoginButton)accessLoginButton.disabled=false;
      setAccessStatus('','');
    }
  }
  function lockSiteForLogin(message=''){
    siteEntryCompleted=false;
    siteEntryTransitioning=false;
    document.body.classList.add('pegs-access-locked');
    if(entryTransition){entryTransition.hidden=true;entryTransition.classList.remove('is-active','is-exiting','is-quick');}
    if(accessGate){accessGate.hidden=false;accessGate.classList.remove('is-hidden','is-authenticating');}
    populateAccessGate();
    if(message)setAccessStatus(message,'');
    setTimeout(()=>{if(accessPasswordInput&&!document.hidden)accessPasswordInput.focus({preventScroll:true});},80);
  }
  async function settleEntryViewport(){
    const active=document.activeElement;
    if(active&&typeof active.blur==='function')active.blur();
    try{window.scrollTo({top:0,left:0,behavior:'auto'});}catch(_){window.scrollTo(0,0);}
    const vv=window.visualViewport;
    if(!vv){
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      return;
    }
    await new Promise(resolve=>{
      const started=performance.now();
      let previousHeight=Number(vv.height||0),previousWidth=Number(vv.width||0),stableFrames=0,raf=0;
      const finish=()=>{if(raf)cancelAnimationFrame(raf);resolve();};
      const tick=()=>{
        const height=Number(vv.height||0),width=Number(vv.width||0);
        if(Math.abs(height-previousHeight)<1&&Math.abs(width-previousWidth)<1)stableFrames+=1;
        else stableFrames=0;
        previousHeight=height;previousWidth=width;
        if(stableFrames>=5||performance.now()-started>=850){finish();return;}
        raf=requestAnimationFrame(tick);
      };
      raf=requestAnimationFrame(tick);
    });
  }
  // v14.9: the full theatrical entry is a first-time moment. It plays once per
  // device; later logins get a short welcome, and a restored session (re-opening
  // the app mid-season) goes straight in. Any tap or Esc/Enter/Space skips it.
  const ENTRY_SEEN_KEY='pegs-entry-seen-v149';
  function entryModeForLogin(){
    let seen=false;try{seen=localStorage.getItem(ENTRY_SEEN_KEY)==='1';localStorage.setItem(ENTRY_SEEN_KEY,'1');}catch(_){}
    return seen?'quick':'full';
  }
  function waitForVisibleEntryAnimation(mode='full'){
    if(!entrySentinel)return Promise.resolve();
    const reduced=Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    return new Promise(resolve=>{
      let done=false,visibleMs=0,last=performance.now(),raf=0;
      const skipKeys=new Set(['Escape','Enter',' ']);
      const onKey=e=>{if(skipKeys.has(e.key)){e.preventDefault();finish();}};
      const finish=()=>{if(done)return;done=true;entrySentinel.removeEventListener('animationend',finish);entryTransition?.removeEventListener('pointerdown',finish);document.removeEventListener('keydown',onKey,true);if(raf)cancelAnimationFrame(raf);resolve();};
      const limit=reduced?(mode==='quick'?1200:1900):(mode==='quick'?2600:12500);
      const tick=now=>{if(done)return;if(!document.hidden)visibleMs+=Math.max(0,now-last);last=now;if(visibleMs>=limit){finish();return;}raf=requestAnimationFrame(tick);};
      if(!reduced)entrySentinel.addEventListener('animationend',finish,{once:true});
      entryTransition?.addEventListener('pointerdown',finish);
      document.addEventListener('keydown',onKey,true);
      raf=requestAnimationFrame(tick);
    });
  }
  async function completeSiteEntry({teamKey='',commissioner=false,mode='full'}={}){
    if(siteEntryCompleted&&!document.body.classList.contains('pegs-access-locked'))return;
    if(siteEntryTransitioning)return;
    siteEntryTransitioning=true;
    const k=String(teamKey||loggedTeamKey()||'').toUpperCase(),t=teamMap[k]||null;
    const kicker=document.getElementById('entry-welcome-kicker'),name=document.getElementById('entry-welcome-name'),label=document.getElementById('entry-loading-label');
    if(mode!=='none')await settleEntryViewport();
    if(kicker)kicker.textContent=t?'Welcome back,':(commissioner?'Access confirmed':'Welcome to');
    if(name)name.textContent=t?t.name:(commissioner?'PEGS Commissioner':'PEGS Supercoach Franchise');
    if(label)label.textContent='PEGS Supercoach Franchise';
    if(accessGate)accessGate.classList.add('is-hidden');
    if(entryTransition&&mode!=='none'){
      entryTransition.hidden=false;
      entryTransition.classList.remove('is-active','is-exiting','is-quick');
      if(mode==='quick')entryTransition.classList.add('is-quick');
      void entryTransition.offsetWidth;
      entryTransition.classList.add('is-active');
      await waitForVisibleEntryAnimation(mode);
      entryTransition.classList.add('is-exiting');
      const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      await new Promise(r=>setTimeout(r,reduced?200:(mode==='quick'?240:420)));
    }
    document.body.classList.remove('pegs-access-locked');
    if(entryTransition){entryTransition.hidden=true;entryTransition.classList.remove('is-active','is-exiting','is-quick');}
    if(accessGate)accessGate.hidden=true;
    siteEntryCompleted=true;
    siteEntryTransitioning=false;
    updateSessionUI();render();
    if(k)setTimeout(()=>warmTeamPortraitCache(k),0);
    setTimeout(()=>main?.focus({preventScroll:true}),30);
  }
  function beginPostLoginSync(){
    return syncFromServer({force:true}).then(()=>{backgroundRefreshUi();}).catch(syncError=>{console.warn('Post-login sync incomplete',syncError);});
  }
  async function handleAccessTeamLogin(){
    if(!backendConfigured()){setAccessStatus('Team Login needs the configured PEGS league server.','error');return;}
    const k=String(accessTeamSelect?.value||'').toUpperCase(),pw=String(accessPasswordInput?.value||'').trim();
    if(!teamMap[k]){setAccessStatus('Choose your franchise.','error');return;}
    if(!pw){setAccessStatus('Enter your team password.','error');accessPasswordInput?.focus();return;}
    if(accessLoginButton){accessLoginButton.disabled=true;accessLoginButton.textContent='Authenticating…';}
    setAccessStatus('Checking your franchise login…','');
    const authStarted=performance.now();
    beginAccessAuthenticationStage();
    try{
      await backendLogin(teamAuthEmail(k),pw,'team');
      saveRememberedTeamLogin(k,'',Boolean(accessRememberInput?.checked));
      if(accessPasswordInput)accessPasswordInput.value='';
      transactionScope='mine';
      updateSessionUI();
      setAccessStatus('Login confirmed. Welcome to PEGS.','success');
      if(window.PEGS_BOOT?.gateOnly){await finishAccessAuthenticationStage(true,authStarted);window.PEGS_BOOT.afterLogin();return;}
      void beginPostLoginSync();
      await finishAccessAuthenticationStage(true,authStarted);
      await completeSiteEntry({teamKey:k,mode:entryModeForLogin()});
    }catch(e){
      await finishAccessAuthenticationStage(false,authStarted);
      setAccessStatus(e.message||'Team login failed.','error');
      accessPasswordInput?.focus();
    }finally{
      if(accessLoginButton){accessLoginButton.disabled=false;accessLoginButton.textContent='Log in';}
    }
  }
  function enforceAccessAfterLogout(message='Logged out.'){
    updateSessionUI();
    if(siteAccessGranted()){render();return;}
    lockSiteForLogin(message);
  }
  function setupAccessGate(){
    populateAccessGate();
    accessLoginForm?.addEventListener('submit',e=>{e.preventDefault();void handleAccessTeamLogin();});
    accessTeamSelect?.addEventListener('change',()=>{if(accessPasswordInput)accessPasswordInput.value='';setAccessStatus('','');});
    document.getElementById('access-commissioner')?.addEventListener('click',()=>{void commissionerUI();commissionerDialog.showModal();});
  }
  function incomingTradeRequests(){const k=loggedTeamKey();return k?proposalCache.filter(p=>p.type==='TRADE'&&p.status==='AWAITING_COUNTERPARTY'&&p.counterpartyTeam===k):[];}
  function updateSessionUI(){
    const label=document.getElementById('team-login-label'),kicker=document.getElementById('team-session-kicker'),avatar=document.getElementById('team-session-avatar'),dot=document.getElementById('team-notification-dot'),teamBtn=document.getElementById('open-team-login'),comm=document.getElementById('open-commissioner');
    const signedIn=teamLoggedIn(),current=signedIn?team(loggedTeamKey()):null;
    if(label)label.textContent=signedIn?current.owner:'Team Login';
    if(kicker)kicker.textContent=signedIn?current.name:'Franchise';
    if(avatar){avatar.textContent=signedIn?(current.code||String(current.owner||'T').slice(0,2)).slice(0,2):'T';avatar.style.setProperty('--team-accent',signedIn?(current.accent||'#4d91ff'):'#4d91ff');}
    if(teamBtn)teamBtn.classList.toggle('is-team-session',signedIn);
    if(dot){const n=incomingTradeRequests().length;dot.hidden=!n;dot.innerHTML=n?`${n}<span class="visually-hidden"> trade request${n===1?'':'s'} waiting</span>`:'';}
    renderBell();
    if(comm){
      const enabled=commissionerLoggedIn();
      comm.classList.toggle('commissioner-mode-active',enabled);
      comm.setAttribute('aria-label',enabled?'Commissioner Mode enabled — open Control Centre':'Commissioner login');
      comm.title=enabled?'Commissioner Mode enabled — open Control Centre':'Commissioner login';
      comm.innerHTML=enabled?'<span class="commissioner-mode-dot" aria-hidden="true"></span><span class="commissioner-mode-label">Commissioner</span>':'<span aria-hidden="true">C</span>';
    }
  }
  function teamNotificationBanner(){
    if(!teamLoggedIn())return '';const n=incomingTradeRequests().length;if(!n)return '';
    return `<button class="home-trade-notification" data-route="transactions"><span class="notification-pulse">${n}</span><span><strong>${n} trade request${n===1?'':'s'} awaiting your decision</strong><small>Review the trade impact, accept or decline.</small></span><span class="notification-open">Review →</span></button>`;
  }
  function ordinal(value){
    const n=Math.max(0,Number(value||0));if(!n)return '—';const mod100=n%100;if(mod100>=11&&mod100<=13)return `${n}th`;const mod10=n%10;return `${n}${mod10===1?'st':mod10===2?'nd':mod10===3?'rd':'th'}`;
  }
  function teamFixtureRows(teamKey){
    const k=String(teamKey||'').toUpperCase();
    return effectiveFixtures().filter(f=>f?.home&&f?.away&&(f.home===k||f.away===k)).slice().sort((a,b)=>Number(a.round)-Number(b.round));
  }
  function personalisedCurrentRound(){
    return playerProfileRoundCeiling();
  }
  function completedTeamFixtures(teamKey){
    const k=String(teamKey||'').toUpperCase(),setup=activeSeasonSetup(),current=personalisedCurrentRound(),seasonResults=getSeasonResults()?.[String(currentSeason())]||{},out=[];
    for(const f of teamFixtureRows(k)){
      const round=Number(f.round||0);if(round>current)continue;
      let hs=0,as=0,complete=false;
      if(setup){
        const rr=seasonResults[String(round)];if(!rr)continue;
        complete=Boolean(rr.finalizedAt||round<current);if(!complete)continue;
        hs=Number(rr.teamScores?.[f.home]??calcTeamRound(round,f.home).actual??0);as=Number(rr.teamScores?.[f.away]??calcTeamRound(round,f.away).actual??0);
      }else{
        const totals=D.roundTotals?.[String(round)]||D.roundTotals?.[round];if(!totals)continue;
        if(hasScoreCorrections()){hs=Number(calcTeamRound(round,f.home).actual||0);as=Number(calcTeamRound(round,f.away).actual||0);}else{hs=Number(totals[f.home]||0);as=Number(totals[f.away]||0);}
        complete=Boolean(hs||as);if(!complete)continue;
      }
      const own=f.home===k?hs:as,opp=f.home===k?as:hs,opponent=f.home===k?f.away:f.home,result=own>opp?'W':own<opp?'L':'D';
      out.push({fixture:f,round,homeScore:hs,awayScore:as,ownScore:own,opponentScore:opp,opponent,result,margin:Math.abs(own-opp)});
    }
    return out;
  }
  function transactionInvolvesTeam(x,teamKey){
    const k=String(teamKey||'').toUpperCase();if(!k||!x)return false;
    if(String(x.team||'').toUpperCase()===k)return true;
    if(x._source==='modern'){
      const a=x._action||{};
      if([a.team,a.teamA,a.teamB].some(v=>String(v||'').toUpperCase()===k))return true;
      if((a.moves||[]).some(m=>String(m.from||'').toUpperCase()===k||String(m.to||'').toUpperCase()===k))return true;
      if(Object.keys(a.conditionalDelists||{}).some(v=>String(v).toUpperCase()===k))return true;
      return false;
    }
    const meta=x._meta||{},inv=meta.inverse||{};
    if([meta.team,meta.teamA,meta.teamB,inv.team].some(v=>String(v||'').toUpperCase()===k))return true;
    return (inv.moves||[]).some(m=>String(m.from||'').toUpperCase()===k||String(m.to||'').toUpperCase()===k);
  }
  function personalisedLadderData(){
    const regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),rows=D.teams.map(t=>{
      const games=completedTeamFixtures(t.key).filter(x=>Number(x.round)<=regular),r={position:0,team:t.key,played:games.length,wins:0,losses:0,draws:0,pf:0,pa:0,points:0,percentage:0};
      for(const g of games){r.pf+=Number(g.ownScore||0);r.pa+=Number(g.opponentScore||0);if(g.result==='W'){r.wins++;r.points+=4;}else if(g.result==='L')r.losses++;else{r.draws++;r.points+=2;}}
      r.percentage=r.pa?100*r.pf/r.pa:(r.pf?999:0);return r;
    });
    rows.sort((a,b)=>b.points-a.points||b.percentage-a.percentage||b.pf-a.pf||a.team.localeCompare(b.team));rows.forEach((r,i)=>r.position=i+1);return rows;
  }
  function personalisedFormBars(teamKey){
    const regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),form=completedTeamFixtures(teamKey).filter(x=>Number(x.round)<=regular).slice(-5).map(x=>x.result);
    return `<div class="form-results" aria-label="Last five results: ${form.join(', ')}">${form.length?form.map(v=>`<span class="${v==='W'?'win':v==='L'?'loss':'draw'}" title="${v==='W'?'Win':v==='L'?'Loss':'Draw'}">${v}</span>`).join(''):'<span class="empty-form">—</span>'}</div>`;
  }
  function dashboardDraftPhase(){
    const state=getDraftState(),regular=Number(activeSeasonSetup()?.pegsRegularRounds||20);
    if(state.active)return normalizedDraftType(state.type||'Pre-Season');
    return Number(personalisedCurrentRound())<=regular?'Mid-Season':'Pre-Season';
  }
  function teamDashboardData(teamKey){
    const k=String(teamKey||'').toUpperCase(),currentRound=personalisedCurrentRound(),fixtures=teamFixtureRows(k),completed=completedTeamFixtures(k),ladder=personalisedLadderData(),ladderRow=ladder.find(r=>r.team===k)||null;
    const currentFixture=fixtures.find(f=>Number(f.round)===currentRound)||null,last=completed.length?completed[completed.length-1]:null;
    const currentCompleted=currentFixture&&last&&Number(last.round)===Number(currentFixture.round);
    const nextFixture=!currentCompleted&&currentFixture?currentFixture:(fixtures.find(f=>Number(f.round)>currentRound)||null);
    const displayFixture=nextFixture||currentFixture||null,regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),regularCompleted=completed.filter(x=>Number(x.round)<=regular),scores=regularCompleted.map(x=>Number(x.ownScore||0)).filter(Number.isFinite);
    const roster=effectiveRosters()[k]||[],summary=rosterSummary(roster),expiring=roster.filter(p=>Number(p.contractEnd||0)===Number(currentSeason())).length,form=completed.slice(-5).map(x=>x.result),scoreAvg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
    const phase=dashboardDraftPhase(),picks=ownedDraftPicks(k,phase,{excludePending:false}),moves=transactionRecords().filter(x=>transactionInvolvesTeam(x,k)).slice(0,4);
    const projectedRow=activeSeasonSetup()&&currentFixture&&!currentCompleted&&Number(currentFixture.round)<=regular?projectedLadderForRound(currentRound).find(r=>r.team===k)||ladderRow:ladderRow;
    return {teamKey:k,currentRound,fixtures,completed,last,currentFixture,nextFixture,displayFixture,ladder,ladderRow,projectedRow,roster,summary,expiring,form,scoreAvg,phase,picks,moves};
  }
  function dashboardMatchupCard(data){
    const f=data.displayFixture;if(!f)return '<div class="empty">No upcoming fixture is currently configured.</div>';
    const round=Number(f.round),home=calcTeamRound(round,f.home),away=calcTeamRound(round,f.away),isCurrent=round===Number(data.currentRound),final=completedTeamFixtures(data.teamKey).some(x=>Number(x.round)===round),badge=final?'FINAL':isCurrent?liveRoundBadge(round).label:'UP NEXT';
    return `<button class="my-matchup-card" data-action="open-matchup" data-round="${round}" data-home="${esc(f.home)}" data-away="${esc(f.away)}"><div class="my-matchup-card-head"><span class="eyebrow">${esc(roundLabel(round))}</span><span class="badge ${final?'green':isCurrent?'blue':'neutral'}">${esc(badge)}</span></div><div class="my-matchup-teams"><div>${teamIdentity(f.home,'sm')}<strong>${final||isCurrent?home.actual:'—'}</strong><small>${!final?`Proj ${Math.round(home.projected||0)}`:'Final'}</small></div><span class="vs-dot">VS</span><div>${teamIdentity(f.away,'sm')}<strong>${final||isCurrent?away.actual:'—'}</strong><small>${!final?`Proj ${Math.round(away.projected||0)}`:'Final'}</small></div></div><span class="my-matchup-open">View matchup →</span></button>`;
  }
  function renderPersonalizedHome(teamKey){
    const d=teamDashboardData(teamKey),t=team(teamKey),last=d.last,next=d.nextFixture,ladder=d.ladderRow||{},projected=d.projectedRow||ladder,seasonClosed=!activeSeasonSetup()&&Boolean(D.meta.seasonComplete);
    const lastLabel=last?`${last.result} · ${Number(last.ownScore).toLocaleString('en-AU')}–${Number(last.opponentScore).toLocaleString('en-AU')}`:'No result yet';
    const lastSub=last?`${roundLabel(last.round)} vs ${team(last.opponent).owner}`:'Season results will appear here';
    const nextOpponent=next?(next.home===teamKey?next.away:next.home):'',nextLabel=seasonClosed?'Season complete':(next?`R${Number(next.round)} · ${team(nextOpponent).owner}`:'Not scheduled');
    const ladderIndex=Math.max(0,d.ladder.findIndex(r=>r.team===teamKey)),start=Math.max(0,Math.min(ladderIndex-2,Math.max(0,d.ladder.length-5))),nearby=d.ladder.slice(start,start+5);
    const form=d.form.length?d.form.map(v=>`<span class="my-form-pill ${v==='W'?'win':v==='L'?'loss':'draw'}">${v}</span>`).join(''):'<span class="muted-copy">No completed fixtures yet</span>';
    const picks=d.picks.slice(0,8),pickHtml=picks.length?picks.map(p=>`<span class="my-pick-chip"><b>${p.pick}</b><small>R${p.round}${p.originalOwner!==p.owner?` · from ${esc(team(p.originalOwner).owner)}`:''}</small></span>`).join(''):'<span class="muted-copy">No ${esc(d.phase)} picks currently owned.</span>';
    const moves=d.moves.length?d.moves.map(x=>transactionItem(x,false)).join(''):'<div class="empty">No confirmed franchise moves yet.</div>';
    const currentFixture=d.currentFixture,matchRoute=currentFixture?`matchups/${currentFixture.round}/${currentFixture.home}/${currentFixture.away}`:(next?`matchups/${next.round}/${next.home}/${next.away}`:'matchups');
    main.innerHTML=`${teamNotificationBanner()}<section class="my-franchise-home" data-team="${esc(teamKey)}">
      <header class="card my-franchise-hero" style="--accent:${esc(t.accent)}"><div class="my-franchise-hero-team">${figurehead(teamKey,'lg')}<div><span class="badge green">YOUR FRANCHISE</span><span class="eyebrow">${currentSeason()} · ${seasonClosed?'Season complete':`Round ${d.currentRound}`}</span><h1>Welcome back, ${esc(t.owner)}</h1><p>${esc(t.name)}</p></div></div></header>
      <section class="my-franchise-kpis" aria-label="Franchise overview"><article class="card my-kpi"><span>Ladder position</span><strong>${ordinal(ladder.position)}</strong><small>${ladder.points??0} pts · ${Number(ladder.percentage||0).toFixed(1)}%</small>${projected&&ladder.position&&projected.position!==ladder.position?`<em>Projected ${ordinal(projected.position)}</em>`:''}</article><article class="card my-kpi"><span>Season record</span><strong>${ladder.wins??0}–${ladder.losses??0}${ladder.draws?`–${ladder.draws}`:''}</strong><small>${ladder.played??0} completed</small></article><article class="card my-kpi"><span>Last result</span><strong>${esc(lastLabel)}</strong><small>${esc(lastSub)}</small></article><article class="card my-kpi"><span>Next fixture</span><strong>${esc(nextLabel)}</strong><small>${seasonClosed?'Off-season':(nextOpponent?esc(team(nextOpponent).name):'Fixture TBC')}</small></article></section>
      <section class="my-franchise-main-grid is-single"><article class="card card-pad my-current-match"><div class="section-title"><div><span class="eyebrow">Match centre</span><h2>${currentFixture&&!d.completed.some(x=>Number(x.round)===Number(currentFixture.round))?'Your current matchup':'Your next matchup'}</h2></div><button class="link-button" data-route="matchups">All matchups</button></div>${dashboardMatchupCard(d)}</article></section>
      <section class="my-franchise-secondary-grid"><article class="card card-pad"><div class="section-title"><div><span class="eyebrow">Recent form</span><h2>Last five</h2></div><button class="link-button" data-route="results">Results</button></div><div class="my-form-line">${form}</div><div class="my-score-summary"><span>Regular-season score average</span><strong>${d.scoreAvg||'—'}</strong></div></article><article class="card card-pad"><div class="section-title"><div><span class="eyebrow">Your position</span><h2>Ladder neighbourhood</h2></div><button class="link-button" data-route="ladder">Full ladder</button></div><div class="my-mini-ladder">${nearby.map(r=>`<button data-route="team/${r.team}" class="my-mini-ladder-row ${r.team===teamKey?'is-me':''}"><b>${r.position}</b>${teamIdentity(r.team,'sm')}<span>${r.wins}-${r.losses}</span><strong>${r.points}</strong></button>`).join('')}</div></article></section>
    </section>`;
  }
  async function hashPin(pin) {
    if(globalThis.crypto?.subtle){const bytes=new TextEncoder().encode(pin);const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');}
    let h=0; for(const c of pin) h=((h<<5)-h)+c.charCodeAt(0)|0; return String(h);
  }

  async function teamLoginUI(){
    if(!backendConfigured()){
      teamLoginContent.innerHTML='<div class="commissioner-body commissioner-login"><div class="notice danger"><strong>Team accounts require the shared Supabase backend.</strong></div></div>';
      return;
    }
    if(teamLoggedIn()){
      const k=loggedTeamKey(),incoming=incomingTradeRequests();
      teamLoginContent.innerHTML=`<div class="commissioner-body commissioner-login"><div class="team-login-avatar">${figurehead(k,'md')}</div><span class="eyebrow">Signed in</span><h3>${esc(team(k).owner)} · ${esc(team(k).name)}</h3><p>This login can only submit actions for this franchise.${commissionerLoggedIn()?' Commissioner Mode is also enabled in this browser session.':''}</p>${incoming.length?`<div class="notice trade-notification"><strong>${incoming.length} trade request${incoming.length===1?'':'s'} waiting.</strong> Review ${incoming.length===1?'it':'them'} in Moves.</div>`:''}<div class="button-row"><button class="secondary-button" id="team-settings">Settings &amp; notifications</button><button class="secondary-button" id="team-logout">Log out</button></div></div>`;
      document.getElementById('team-go-moves')?.addEventListener('click',()=>{teamDialog.close();routeTo('transactions');});
      document.getElementById('team-settings')?.addEventListener('click',()=>{teamDialog.close();void openAccountSettings();});
      document.getElementById('team-logout')?.addEventListener('click',()=>{teamCredentialCache=[];void disablePush().catch(()=>{});clearBackendSession();proposalCache=[];if(!commissionerLoggedIn())clearLeagueCache();teamDialog.close();toast('Team logged out.');enforceAccessAfterLogout('Team logged out. Log in to re-enter PEGS.');});
      return;
    }
    const saved=rememberedTeamLogin(),options=D.teams.map(t=>`<option value="${t.key}" ${saved?.teamKey===t.key?'selected':''}>${esc(t.owner)} · ${esc(t.name)}</option>`).join('');
    teamLoginContent.innerHTML=`<div class="commissioner-body commissioner-login"><div class="team-login-avatar"><span class="commissioner-lock">T</span></div><span class="eyebrow">Franchise access</span><h3>Team Login</h3><p>Choose your coach username and enter your team password.</p><div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="team-login-team">Coach username</label><select class="select" id="team-login-team">${options}</select></div><div class="field-group"><label for="team-login-password">Password</label><input class="search-input" id="team-login-password" type="password" autocomplete="current-password" placeholder="Enter password"></div></div><label class="access-remember-row" style="margin-top:12px"><input id="team-login-remember" type="checkbox" ${localStorage.getItem('pegs-keep-signed-in-v15')?'checked':''}><span><strong>Keep me signed in on this device on this device</strong><small>Stored only in this browser. Avoid this on a shared device.</small></span></label><div class="button-row"><button class="primary-button" id="team-login-submit">Login to my team</button></div><div class="notice" style="margin-top:16px"><strong>Permissions:</strong> your login is tied to one franchise. Commissioner Mode, when enabled, remains a separate concurrent permission layer. PEGS will not accept a draft pick, swap, rookie elevation, delisting or trade proposal for another team.</div></div>`;
    const teamEl=document.getElementById('team-login-team'),pwEl=document.getElementById('team-login-password'),rememberEl=document.getElementById('team-login-remember');
    teamEl?.addEventListener('change',()=>{pwEl.value='';});
    const login=async()=>{const k=String(teamEl?.value||'').toUpperCase(),pw=String(pwEl?.value||'').trim();if(!pw){toast('Enter your team password.');return;}try{await backendLogin(teamAuthEmail(k),pw,'team');saveRememberedTeamLogin(k,'',Boolean(rememberEl?.checked));if(window.PEGS_BOOT?.gateOnly){window.PEGS_BOOT.afterLogin();return;}transactionScope='mine';dismissDialog(teamDialog);updateSessionUI();toast(`${team(k).owner} logged in.${commissionerLoggedIn()?' Commissioner Mode remains enabled.':''}`);render();void beginPostLoginSync();}catch(e){toast(e.message||'Team login failed.');}};
    document.getElementById('team-login-submit')?.addEventListener('click',login);
    pwEl?.addEventListener('keydown',e=>{if(e.key==='Enter')void login();});
  }

  function tradeActionFor(teamA,teamB,assetsA,assetsB,conditionalDelistsA=[],conditionalDelistsB=[]){
    const moves=[];(assetsA?.players||[]).forEach(player=>moves.push({player,from:teamA,to:teamB}));(assetsB?.players||[]).forEach(player=>moves.push({player,from:teamB,to:teamA}));
    const conditionalDelists={};
    if(teamA)conditionalDelists[teamA]=[...new Set((conditionalDelistsA||[]).filter(Boolean))];
    if(teamB)conditionalDelists[teamB]=[...new Set((conditionalDelistsB||[]).filter(Boolean))];
    return {type:'Trade',status:'CONFIRMED',teamA,teamB,moves,conditionalDelists};
  }
  function rosterImpactTeamHtml(teamKey,beforeRows,afterRows,label='After proposed move'){
    const b=rosterSummary(beforeRows||[]),a=rosterSummary(afterRows||[]),legal=rosterIsLegal(afterRows||[]);
    const item=(text,before,after,cap,kind='money')=>{const roomBefore=Number(cap)-Number(before),roomAfter=Number(cap)-Number(after),fmt=kind==='money'?money:(n=>String(n));return `<div class="trade-impact-row"><span>${esc(text)}</span><span>${fmt(before)} <small>(${kind==='money'?money(roomBefore)+' room':roomBefore+' room'})</small></span><span class="trade-impact-arrow">→</span><strong class="${roomAfter<0?'impact-bad':'impact-good'}">${fmt(after)} <small>(${kind==='money'?money(roomAfter)+' room':roomAfter+' room'})</small></strong></div>`;};
    const invalid=a.counts.invalidFieldPositions||0;
    return `<article class="trade-impact-card ${legal?'legal':'blocked'}"><div class="section-title"><div class="trade-team-label" style="--trade-accent:${esc(team(teamKey).accent)}"><span class="trade-team-dot"></span><div><strong>${esc(team(teamKey).name)}</strong><small>${esc(team(teamKey).owner)}</small></div></div><span class="eyebrow">${esc(label)}</span><span class="badge ${legal?'green':'red'}">${legal?'CAN ACCOMMODATE':'BLOCKED'}</span></div><div class="trade-impact-head"><span>Rule</span><span>Before</span><span></span><span>After</span></div>${item('Main salary',b.caps.main,a.caps.main,D.rules.mainContractCap)}${item('Field salary',b.caps.field,a.caps.field,D.rules.fieldCap)}${item('Rookie salary',b.caps.rookie,a.caps.rookie,D.rules.rookieContractCap)}${item('Main contracts',b.counts.main||0,a.counts.main||0,28,'count')}${item('Field players',b.counts.field,a.counts.field,D.rules.maxFieldPlayers,'count')}<div class="trade-position-impact">${Object.entries(D.rules.positionMax).map(([pos,max])=>`<span class="${Number(a.counts[pos]||0)>Number(max)?'impact-bad':''}">${pos} <b>${b.counts[pos]||0} → ${a.counts[pos]||0}</b> / ${max}</span>`).join('')}${invalid?`<span class="impact-bad">Invalid field position <b>${invalid}</b></span>`:''}</div></article>`;
  }
  function tradeImpactTeamHtml(teamKey,beforeRows,afterRows){return rosterImpactTeamHtml(teamKey,beforeRows,afterRows,'After proposed trade');}
  function tradeImpactHtml(teamA,teamB,assetsA,assetsB,conditionalDelistsA=[],conditionalDelistsB=[]){
    if(!teamA||!teamB)return '<div class="notice">Choose both franchises to see the trade impact.</div>';
    const before=effectiveRosters(),after=effectiveRosters(tradeActionFor(teamA,teamB,assetsA,assetsB,conditionalDelistsA,conditionalDelistsB));
    return `<div class="trade-impact-grid">${tradeImpactTeamHtml(teamA,before[teamA]||[],after[teamA]||[])}${tradeImpactTeamHtml(teamB,before[teamB]||[],after[teamB]||[])}</div>`;
  }

  function tradeAssetPlayerRecord(teamKey,name){
    const canon=canonicalPlayerName(name),rows=effectiveRosters()[teamKey]||[],rec=rows.find(p=>canonicalPlayerName(p.player)===canon);
    if(rec)return rec;
    const pool=playerPoolRecord(name)||{};
    return name?{player:name,position:pool.position||'',salary:Number(pool.startPrice||pool.price||0),contract:'',status:'',contractEnd:'',club:pool.club||''}:null;
  }
  function tradeAssetPickRecord(ref,type='Pre-Season'){
    const x=decodePickRef(ref,type),ledger=draftPickLedger(x.type,{season:x.season}),rec=ledger.find(p=>p.id===x.id||p.pick===x.pick);
    return rec?{...rec,type:x.type,season:x.season}:{...x,round:x.round||Math.ceil(Number(x.pick||0)/Math.max(1,D.teams.length)),originalOwner:x.originalOwner||'',owner:x.owner||''};
  }
  function tradeVisualPlayerCard(teamKey,name){
    const rec=tradeAssetPlayerRecord(teamKey,name);if(!rec)return '';
    const t=team(teamKey),src=playerPhotoUrl(rec.player,rec.club),initials=String(rec.player||'').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase(),positions=positionChoices(rec.position||'');
    return `<article class="trade-visual-player" style="--trade-accent:${esc(t.accent)}"><div class="trade-visual-headshot"><span>${esc(initials||t.code)}</span>${src?`<img ${photoAttr(src)} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</div><div class="trade-visual-copy"><div class="trade-visual-player-top"><strong>${esc(rec.player)}</strong><b>${money(rec.salary)}</b></div><div class="trade-visual-position-row">${(positions.length?positions:[rec.position||'—']).map(pos=>`<span>${esc(pos)}</span>`).join('')}</div><small>${[rec.contract,rec.status,rec.contractEnd?`Renew ${rec.contractEnd}`:''].filter(Boolean).map(esc).join(' · ')||'Current PEGS player'}</small></div></article>`;
  }
  function tradeVisualPickCard(teamKey,ref,type='Pre-Season'){
    const rec=tradeAssetPickRecord(ref,type),t=team(teamKey),origin=rec.originalOwner&&teamMap[rec.originalOwner]?team(rec.originalOwner).owner:'Original owner';
    return `<article class="trade-visual-pick" style="--trade-accent:${esc(t.accent)}"><div class="trade-pick-number"><span>R${Number(rec.round||0)}</span><strong>${Number(rec.pick||0)}</strong></div><div><span class="eyebrow">${esc(rec.season)} ${esc(rec.type)}</span><h4>PICK ${Number(rec.pick||0)}</h4><small>${esc(origin)}${rec.owner&&rec.originalOwner&&rec.owner!==rec.originalOwner?' · acquired pick':''}</small></div></article>`;
  }
  function tradeVisualDelistCard(teamKey,name){
    const rec=tradeAssetPlayerRecord(teamKey,name);if(!rec)return '';
    const t=team(teamKey),src=playerPhotoUrl(rec.player,rec.club),initials=String(rec.player||'').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
    return `<article class="trade-visual-player trade-visual-delist" style="--trade-accent:${esc(t.accent)}"><div class="trade-visual-headshot"><span>${esc(initials||t.code)}</span>${src?`<img ${photoAttr(src)} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</div><div class="trade-visual-copy"><div class="trade-visual-player-top"><strong>${esc(rec.player)}</strong><b>− ${money(rec.salary)}</b></div><div class="trade-visual-position-row"><span>CONDITIONAL DELIST</span></div><small>Removed only if this trade is accepted and Commissioner-approved.</small></div></article>`;
  }
  function tradeVisualSide(teamKey,targetKey,assets,type='Pre-Season',conditionalDelists=[]){
    if(!teamKey)return '<div class="trade-visual-empty">Select a franchise.</div>';
    const t=team(teamKey),players=assets?.players||[],picks=assets?.picks||[],delists=(conditionalDelists||[]).filter(Boolean),cards=[...players.map(x=>tradeVisualPlayerCard(teamKey,x)),...picks.map(x=>tradeVisualPickCard(teamKey,x,type)),...delists.map(x=>tradeVisualDelistCard(teamKey,x))];
    const sum=rosterSummary(effectiveRosters()[teamKey]||[]),count=[players.length?`${players.length} player${players.length===1?'':'s'}`:'',picks.length?`${picks.length} pick${picks.length===1?'':'s'}`:'',delists.length?`${delists.length} delist${delists.length===1?'':'s'}`:''].filter(Boolean).join(' · ')||'No assets selected';
    return `<section class="trade-visual-side" style="--trade-accent:${esc(t.accent)}"><div class="trade-visual-side-head"><div class="trade-team-label large" style="--trade-accent:${esc(t.accent)}"><span class="trade-team-dot"></span><div><span class="eyebrow">Sends to ${esc(targetKey?team(targetKey).name:'trade partner')}</span><h3>${esc(t.name)}</h3><small>${esc(t.owner)}</small></div></div><span class="badge neutral">${esc(count)}</span></div><div class="trade-visual-cap-chips"><span>Main room ${compactMoney(D.rules.mainContractCap-sum.caps.main)}</span><span>Field room ${compactMoney(D.rules.fieldCap-sum.caps.field)}</span><span>Rookie room ${compactMoney(D.rules.rookieContractCap-sum.caps.rookie)}</span></div><div class="trade-visual-assets">${cards.join('')||'<div class="trade-visual-empty">Select players, draft picks or conditional delistings to preview them here.</div>'}</div></section>`;
  }
  function tradeVisualAssetsHtml(teamA,teamB,assetsA,assetsB,type='Pre-Season',conditionalDelistsA=[],conditionalDelistsB=[]){
    if(!teamA||!teamB)return '<div class="trade-visual-empty trade-visual-empty-wide">Choose a trade partner to open the visual trade board.</div>';
    return `<div class="trade-visual-board">${tradeVisualSide(teamA,teamB,assetsA,type,conditionalDelistsA)}<div class="trade-visual-swap">⇄</div>${tradeVisualSide(teamB,teamA,assetsB,type,conditionalDelistsB)}</div>`;
  }


  function elevationSeasonFor(phase='Pre-Season'){
    const normalized=normalizedDraftType(phase);return normalized==='Pre-Season'?draftSeasonFor('Pre-Season'):currentSeason();
  }
  function rookieElevationTerms(phase='Pre-Season',season=elevationSeasonFor(phase)){
    const normalized=normalizedDraftType(phase),s=Number(season||elevationSeasonFor(normalized)),mid=normalized==='Mid-Season';
    return {phase:normalized,season:s,years:mid?2.5:3,label:mid?'2.5-year':'3-year',contractEnd:s+3,listStatus:mid?undefined:'Field'};
  }
  function actionSeason(action){
    const explicit=Number(action?.season||action?.draftSeason||0);if(explicit)return explicit;
    const year=Number(String(action?.timestamp||'').slice(0,4));return year||currentSeason();
  }
  // The year an elevation belongs to: mid-season elevations count for their
  // season; end-of-year ones (the next season's Pre-Season window) count for
  // the year just finished.
  function elevationYearFor(phase,season){return /^pre/i.test(String(phase||''))?Number(season)-1:Number(season);}
  function rookieElevationsUsed(teamKey,season=currentSeason(),phase='Mid-Season'){
    const isElevation=x=>['ROOKIE UPGRADE','ROOKIE ELEVATION'].includes(String(x?.type||'').toUpperCase()),mine=x=>String(x.team||'').toUpperCase()===String(teamKey||'').toUpperCase(),year=elevationYearFor(phase,season);
    const legacy=visibleLegacyTransactions().filter(x=>isElevation(x)&&mine(x)&&actionSeason(x)===year).length;
    const live=getCommissionerActions().filter(x=>x.status==='CONFIRMED'&&isElevation(x)&&mine(x)&&elevationYearFor(x.phase,actionSeason(x))===year).length;
    return legacy+live;
  }
  async function fetchRookieElevationQuote(player){
    if(!backendConfigured()||!teamLoggedIn())throw new Error('Team Login required.');
    const cycle=rosterCycleState(),phase=playerMasterPhaseForCycle(cycle),season=elevationSeasonFor(phase),master=currentSupercoachPlayer(player,phase),terms=rookieElevationTerms(phase,season);
    if(!master||Number(master.price||0)<=0||!master.position)throw new Error(`${player} is not available with a confirmed ${phase} SuperCoach price and position.`);
    const masterPositions=positionChoices(master.position);if(!masterPositions.length)throw new Error('The confirmed SuperCoach list has no valid PEGS position for this player.');
    const fn=CONFIG.liveScoreFunction||'supercoach-sync',base=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`,headers={apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+backendToken()};
    const r=await fetch(`${base}?mode=elevation-quote&player=${encodeURIComponent(player)}`,{headers});
    if(!r.ok){let msg='Could not validate the rookie elevation against the confirmed SuperCoach list.';try{const x=await r.json();msg=x.error||msg;}catch(_){msg=await r.text()||msg;}throw new Error(msg);}
    const quote=await r.json(),quotePositions=(quote.positions||[]).map(x=>String(x).toUpperCase()).sort(),wanted=[...masterPositions].sort();
    const priceMatches=Number(quote.price||0)===Number(master.price||0),positionsMatch=quotePositions.length===wanted.length&&quotePositions.every((x,i)=>x===wanted[i]),phaseMatches=normalizedDraftType(quote.phase||phase)===normalizedDraftType(phase)&&Number(quote.season||season)===Number(season);
    if(!priceMatches||!positionsMatch||!phaseMatches)throw new Error('The Supabase Rookie Elevation function is not aligned with the confirmed SuperCoach master list. Deploy the v14.8.3 supercoach-sync function before submitting elevations.');
    return {...quote,price:Number(master.price),positions:masterPositions,source:`Confirmed ${phase} SuperCoach master list`,phase,season,contractEnd:terms.contractEnd,termYears:terms.years,termLabel:terms.label,masterCapturedAt:getPlayerMaster()?.captured_at||'',masterConfirmedAt:getPlayerMaster()?.confirmed_at||''};
  }

  function getPlayerMaster(){
    try{return JSON.parse(localStorage.getItem(PLAYER_MASTER_KEY)||'null');}catch(_){return null;}
  }
  function savePlayerMaster(value){
    const clean=value&&typeof value==='object'?value:null;
    if(clean)void persist('player_master',clean);else localStorage.removeItem(PLAYER_MASTER_KEY);
    return clean;
  }
  function playerMasterPhaseForCycle(cycle=rosterCycleState()){
    return String(cycle?.phase||'').startsWith('MIDSEASON')?'Mid-Season':'Pre-Season';
  }
  // v14.9.1 player identity matching.
  // Supercoach.live shows preferred names ("Lachie Ash", "Joe Fonti") while PEGS
  // rosters carry the formal workbook names ("Lachlan Ash", "Joseph Fonti").
  // Matching runs in tiers, and every SuperCoach record linked to a rostered
  // player is stored under the PEGS name (original kept in scName). That keeps
  // the draft pool, renewals and elevations (browser, SQL and Edge Function all
  // look players up by name) pointing at the same person.
  const NICKNAME_GROUPS=[
    ['samuel','sam','sammy'],['lachlan','lachie','lachy','lochie','lockie'],['joseph','joe','joey'],['joshua','josh'],
    ['nicholas','nick','nic','nicky','nico'],['thomas','tom','tommy'],['matthew','matt','matty','mathew'],['daniel','dan','danny'],
    ['benjamin','ben','benny'],['william','will','willie','billy','bill'],['zachary','zach','zac','zak','zachariah','zack'],
    ['christopher','chris','kristopher'],['jonathan','jon','jonathon','jonny'],['alexander','alex','alec','xander'],['mitchell','mitch'],
    ['harrison','harry'],['henry','harry'],['bradley','brad'],['jacob','jake'],['edward','ed','eddie','ned'],['callum','cal'],
    ['cameron','cam'],['timothy','tim','timmy'],['patrick','paddy','pat'],['michael','mike','mick','mikey'],['nathan','nat','nate'],
    ['nathaniel','nat','nathan'],['oliver','ollie','olly'],['jeremy','jez'],['charles','charlie','chas'],['frederick','fred','freddie','freddy'],
    ['robert','rob','robbie','bob','bobby'],['james','jim','jimmy','jamie'],['anthony','tony','ant'],['andrew','andy','drew'],
    ['stephen','steve','stevie','steven'],['jordan','jordy'],['maximilian','max','maxwell'],['tobias','toby'],['isaac','ike'],
    ['david','dave','davey'],['richard','rich','richie'],['peter','pete'],['gregory','greg'],['douglas','doug'],['francis','frank','frankie'],
    ['vincent','vince'],['dominic','dom'],['sebastian','seb'],['angus','gus'],['augustus','gus'],['archibald','archie'],
    ['tyson','ty'],['tyler','ty'],['lewis','lew'],['jesse','jess'],['elijah','eli'],['kristian','kris'],['phillip','phil','philip'],
    ['joel','joely'],['luke','lukey'],['raphael','raff','rafe'],['jackson','jacko'],['jack','jacko']
  ];
  const NICKNAME_INDEX=(()=>{const m=new Map();NICKNAME_GROUPS.forEach((g,i)=>g.forEach(n=>{if(!m.has(n))m.set(n,new Set());m.get(n).add(i);}));return m;})();
  function nameParts(name){const c=canonicalPlayerName(name).replace(/\b(jnr|jr|snr|sr|ii|iii)\b/g,'').replace(/\s+/g,' ').trim(),parts=c.split(' ');return {full:c,compact:c.replace(/ /g,''),first:parts[0]||'',surname:parts.slice(1).join(' '),surnameCompact:parts.slice(1).join('')};}
  function nicknameEquivalent(a,b){if(!a||!b)return false;if(a===b)return true;const x=NICKNAME_INDEX.get(a),y=NICKNAME_INDEX.get(b);if(!x||!y)return false;for(const i of x)if(y.has(i))return true;return false;}
  function prefixEquivalent(a,b){if(!a||!b||a===b)return false;const [s,l]=a.length<b.length?[a,b]:[b,a];return s.length>=3&&l.startsWith(s);}
  function scPlayerKey(p){return `${canonicalPlayerName(p?.scName||p?.player)}|${normalizeAflCode(p?.club)||String(p?.club||'').toUpperCase()}`;}
  function clubCodeLabel(code){const t=AFL_TEAMS.find(x=>x[0]===code);return t?t[1]:code||'—';}
  function emptyPlayerIdentity(){return {links:{},notOnList:{},rejected:{}};}
  function normalizedPlayerIdentity(value){const v=value&&typeof value==='object'?value:{};return {links:{...(v.links||{})},notOnList:{...(v.notOnList||{})},rejected:{...(v.rejected||{})}};}
  function matchRosterToSupercoach(master,rosters=effectiveRosters()){
    const identity=normalizedPlayerIdentity(master?.identity);
    const sc=(master?.players||[]).map((p,idx)=>{const scName=p.scName||p.player,parts=nameParts(scName);return {idx,scName,club:normalizeAflCode(p.club)||String(p.club||'').toUpperCase(),key:scPlayerKey(p),parts};});
    const byKey=new Map(),byFull=new Map(),byCompact=new Map(),bySurname=new Map();
    const push=(m,k,v)=>{if(!k)return;if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
    sc.forEach(s=>{byKey.set(s.key,s);push(byFull,s.parts.full,s);push(byCompact,s.parts.compact,s);push(bySurname,s.parts.surnameCompact,s);});
    const roster=[];
    for(const [teamKey,rows] of Object.entries(rosters||{}))for(const r of rows||[]){
      const rosterKey=canonicalPlayerName(r.player);if(!rosterKey)continue;
      roster.push({rosterKey,teamKey,player:r.player,club:normalizeAflCode(r.club)||'',contract:r.contract||'',status:r.status||'',salary:Number(r.salary||0),position:r.position||'',contractEnd:Number(r.contractEnd||0),parts:nameParts(r.player)});
    }
    const used=new Map(),result=new Map();
    const free=list=>(list||[]).filter(s=>!used.has(s.idx));
    const assign=(r,s,method)=>{used.set(s.idx,r.rosterKey);result.set(r.rosterKey,{...r,method,sc:s,candidates:[]});};
    const pickByClub=(r,list)=>{if(list.length===1)return list[0];const same=list.filter(s=>s.club&&s.club===r.club);if(same.length===1)return same[0];if(same.length>1&&same.every(s=>s.key===same[0].key))return same[0];return null;};
    // 1. Commissioner-confirmed links (remembered between captures).
    for(const r of roster){const link=identity.links[r.rosterKey];if(!link)continue;const s=byKey.get(link.scKey);if(s&&!used.has(s.idx))assign(r,s,'confirmed');}
    // 2. Exact name, then the same name with spacing/punctuation removed (D'Ambrosio / DAmbrosio).
    for(const tier of [['exact',byFull,'full'],['exact',byCompact,'compact']]){
      for(const r of roster){if(result.has(r.rosterKey))continue;const list=free(tier[1].get(r.parts[tier[2]]));const pick=list.length?pickByClub(r,list):null;if(pick)assign(r,pick,tier[0]);}
    }
    // 3. Known nickname + same surname + same AFL club: automatic, shown for review.
    for(const r of roster){
      if(result.has(r.rosterKey)||identity.notOnList[r.rosterKey])continue;
      const list=free(bySurname.get(r.parts.surnameCompact)).filter(s=>nicknameEquivalent(r.parts.first,s.parts.first)&&identity.rejected[r.rosterKey]!==s.key);
      const sameClub=list.filter(s=>s.club&&s.club===r.club);
      if(sameClub.length===1)assign(r,sameClub[0],'nickname');
    }
    // 4. Everything else needs a Commissioner decision; offer the best candidates.
    const unresolved=[];
    for(const r of roster){
      if(result.has(r.rosterKey))continue;
      if(identity.notOnList[r.rosterKey]){result.set(r.rosterKey,{...r,method:'not-on-list',sc:null,candidates:[]});continue;}
      const surnameMatches=free(bySurname.get(r.parts.surnameCompact)),score=s=>(nicknameEquivalent(r.parts.first,s.parts.first)?4:0)+(prefixEquivalent(r.parts.first,s.parts.first)?3:0)+(s.parts.first[0]===r.parts.first[0]?1:0)+(s.club===r.club?2:0);
      const candidates=surnameMatches.filter(s=>score(s)>=2&&identity.rejected[r.rosterKey]!==s.key).sort((a,b)=>score(b)-score(a)).slice(0,4);
      const row={...r,method:'review',sc:null,candidates};result.set(r.rosterKey,row);unresolved.push(row);
    }
    return {identity,sc,roster,result,used,unresolved};
  }
  function reconcilePlayerMaster(master,rosters=effectiveRosters()){
    if(!master||!Array.isArray(master.players))return master;
    const m=matchRosterToSupercoach(master,rosters),byIdx=new Map();
    for(const row of m.result.values())if(row.sc)byIdx.set(row.sc.idx,row);
    const players=master.players.map((p,idx)=>{
      const scName=p.scName||p.player,row=byIdx.get(idx)||null;
      const base={...p,player:row?row.player:scName,scName,matchMethod:row?row.method:''};
      return {...base,listed:Boolean(row),listingStatus:row?'LISTED':'UNLISTED',pegsTeam:row?.teamKey||'',pegsContract:row?.contract||'',pegsListStatus:row?.status||'',pegsSalary:Number(row?.salary||0),pegsPosition:row?.position||'',pegsContractEnd:Number(row?.contractEnd||0)};
    });
    const strip=r=>({teamKey:r.teamKey,player:r.player,club:r.club,contract:r.contract,status:r.status,salary:r.salary,position:r.position,contractEnd:r.contractEnd});
    const rows=[...m.result.values()];
    const missingRosterPlayers=rows.filter(r=>r.method==='review').map(r=>({...strip(r),candidates:r.candidates.map(s=>({scKey:s.key,scName:s.scName,club:s.club}))}));
    const nicknameMatches=rows.filter(r=>r.method==='nickname'||r.method==='confirmed').map(r=>({...strip(r),method:r.method,scKey:r.sc.key,scName:r.sc.scName,scClub:r.sc.club}));
    const clubChanges=rows.filter(r=>r.sc&&r.club&&r.sc.club&&r.sc.club!==r.club).map(r=>({...strip(r),scClub:r.sc.club,scName:r.sc.scName}));
    const notOnList=rows.filter(r=>r.method==='not-on-list').map(strip);
    const listedCount=players.filter(p=>p.listed).length;
    return {...master,identity:m.identity,players,listed_count:listedCount,unlisted_count:Math.max(0,players.length-listedCount),
      missing_roster_count:missingRosterPlayers.length,missing_roster_players:missingRosterPlayers,
      name_check:{roster_total:rows.length,exact:rows.filter(r=>r.method==='exact').length,nickname:rows.filter(r=>r.method==='nickname').length,confirmed:rows.filter(r=>r.method==='confirmed').length,not_on_list:notOnList.length,unresolved:missingRosterPlayers.length,nickname_matches:nicknameMatches,club_changes:clubChanges,not_on_list_players:notOnList,checked_at:new Date().toISOString()}};
  }
  function savePlayerIdentityDecisions(decisions){
    const master=getPlayerMaster();if(!master)throw new Error('Capture the SuperCoach list first.');
    const identity=normalizedPlayerIdentity(master.identity),now=new Date().toISOString();
    for(const d of decisions||[]){
      const k=canonicalPlayerName(d.rosterPlayer);if(!k)continue;
      if(d.action==='link'&&d.scKey){identity.links[k]={scKey:d.scKey,scName:d.scName||'',rosterPlayer:d.rosterPlayer,decidedAt:now};delete identity.notOnList[k];delete identity.rejected[k];}
      else if(d.action==='not-on-list'){identity.notOnList[k]={rosterPlayer:d.rosterPlayer,decidedAt:now};delete identity.links[k];}
      else if(d.action==='reject'&&d.scKey){identity.rejected[k]=d.scKey;delete identity.links[k];}
    }
    return savePlayerMaster(reconcilePlayerMaster({...master,identity},effectiveRosters()));
  }
  function playerMasterReadiness(phase=playerMasterPhaseForCycle(),season=rosterCycleState().season){
    const wanted=normalizedDraftType(phase),target=Number(season||rosterCycleState().season),master=getPlayerMaster(),match=Boolean(master&&Number(master.season)===target&&normalizedDraftType(master.phase)===wanted),complete=Boolean(match&&master.complete&&Number(master.club_count)===18&&Array.isArray(master.players)&&master.players.length>0),confirmed=Boolean(complete&&master.confirmed_at);
    return {master,match,complete,confirmed,ready:complete&&confirmed,phase:wanted,season:target};
  }
  function currentSupercoachPlayer(name,phase=playerMasterPhaseForCycle()){
    const r=playerMasterReadiness(phase),key=canonicalPlayerName(name);if(!r.complete||!key)return null;
    return (r.master.players||[]).find(p=>canonicalPlayerName(p.player)===key)||null;
  }
  function playerListSeasonCheck(clubResults,players,season,phase){
    const labelled=clubResults.filter(c=>c.sourceSeason!=null),evidence=(labelled.find(c=>c.seasonEvidence)||{}).seasonEvidence||'';
    const gp=players.filter(p=>p.gamesPlayed!=null),playedShare=gp.length?gp.filter(p=>Number(p.gamesPlayed)>0).length/gp.length:null;
    const base={season,phase,labelledClubs:labelled.length,evidence,playedShare,checkedAt:new Date().toISOString()};
    if(labelled.length===clubResults.length&&labelled.length===18)return {...base,verified:true,method:'page-season-label',stale:false};
    // Older Edge Function (no season label) or the site changed: fall back to games played.
    // A Pre-Season list should show no games yet; most players with games means last season.
    if(phase==='Pre-Season'&&playedShare!==null&&playedShare>0.2)return {...base,verified:false,stale:true,method:'games-played',message:`${Math.round(playedShare*100)}% of captured players already have games played, so these are last season's SuperCoach prices, not ${season}. The ${season} Pre-Season list can't be captured until SuperCoach publishes ${season} prices. Your current list has not been changed.`};
    return {...base,verified:false,stale:false,method:'unverified'};
  }
  function playerListSeasonStatus(m){
    const c=m?.season_check||null;
    if(c?.verified)return {ok:true,verified:true,c};
    if(c?.attestedAt)return {ok:true,verified:false,attested:true,c};
    return {ok:false,verified:false,c};
  }
  async function refreshCurrentPlayerMaster(phase=playerMasterPhaseForCycle(),onProgress=()=>{}){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const normalized=normalizedDraftType(phase),cycle=rosterCycleState(),season=Number(cycle.season||rosterCycleTargetSeason()),fn=CONFIG.liveScoreFunction||'supercoach-sync',base=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`,headers={apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+await commissionerAccessToken()};
    // v14.9.1: nothing is saved until the whole capture passes. The first club is
    // checked for the season Supercoach.live is showing, so a Pre-Season list can't
    // be built from last season's prices (and the current list isn't replaced).
    const all=[],clubResults=[];
    const wrongSeason=(found,evidence)=>new Error(`Supercoach.live is still showing ${found} SuperCoach prices${evidence?` ("${evidence}")`:''}, not ${season}. The ${season} ${normalized} list can't be captured until SuperCoach publishes ${season} prices. Your current list has not been changed.`);
    for(let i=0;i<AFL_TEAMS.length;i++){
      const [code]=AFL_TEAMS[i];onProgress(i,code);
      const r=await fetch(`${base}?mode=pool&team=${encodeURIComponent(code)}`,{headers});if(!r.ok)throw new Error(`${code} SuperCoach player list failed: ${await r.text()}`);
      const x=await r.json(),rows=Array.isArray(x.players)?x.players:[],found=x.sourceSeason==null?null:Number(x.sourceSeason);
      if(found!==null&&found!==season)throw wrongSeason(found,x.seasonEvidence||'');
      clubResults.push({club:code,count:rows.length,sourceSeason:found,seasonEvidence:String(x.seasonEvidence||'')});all.push(...rows);
    }
    // Same name at two different clubs is two different players: key by name + club.
    // The same person listed twice at one club (e.g. "Lachlan Ash" and "Lachie Ash")
    // is merged, and every merge/drop is recorded for the Commissioner to see.
    const seen=new Map(),players=[],dropped=[],merged=[];
    for(const p of all){
      const name=String(p.player||'').trim(),club=normalizeAflCode(p.club)||String(p.club||'').toUpperCase(),key=`${canonicalPlayerName(name)}|${club}`;
      if(!canonicalPlayerName(name))continue;
      if(!Number(p.price||0)||!p.position){dropped.push({player:name,club,reason:!Number(p.price||0)?'no price':'no position'});continue;}
      if(seen.has(key))continue;
      const parts=nameParts(name),twin=players.find(x=>x.club===club&&nameParts(x.player).surnameCompact===parts.surnameCompact&&nicknameEquivalent(nameParts(x.player).first,parts.first));
      if(twin){merged.push({kept:twin.player,dropped:name,club});continue;}
      seen.set(key,true);
      players.push({player:name,club,position:String(p.position).toUpperCase(),price:Number(p.price),startPrice:Number(p.startPrice||p.price||0),average:Number(p.average||0),gamesPlayed:p.gamesPlayed==null?null:Number(p.gamesPlayed),source:'Supercoach.live'});
    }
    players.sort((a,b)=>a.player.localeCompare(b.player));
    const previous=getPlayerMaster(),previousCounts=Object.fromEntries((previous?.club_results||[]).map(x=>[x.club,Number(x.count||0)]));
    const clubChecks=clubResults.map(x=>{const kept=players.filter(p=>p.club===x.club).length,prior=previousCounts[x.club];return {...x,kept,previous:Number.isFinite(prior)?prior:null,low:kept<35,dropFromPrevious:Number.isFinite(prior)&&prior-kept>=5};});
    const seasonCheck=playerListSeasonCheck(clubResults,players,season,normalized);
    if(seasonCheck.stale)throw new Error(seasonCheck.message);
    const complete=clubResults.length===18&&clubChecks.every(x=>!x.low),capturedAt=new Date().toISOString();
    let master={season,phase:normalized,captured_at:capturedAt,confirmed_at:null,reconciled_at:null,source:'Supercoach.live current full player list',status:complete?'CAPTURED':'INCOMPLETE',complete,club_count:clubResults.length,club_results:clubChecks,player_count:players.length,players,dropped_rows:dropped,merged_duplicates:merged,identity:normalizedPlayerIdentity(previous?.identity),season_check:seasonCheck};
    master=reconcilePlayerMaster(master,effectiveRosters());savePlayerMaster(master);onProgress(18,'DONE');return master;
  }
  async function captureSeasonAverages(season,onProgress=()=>{}){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const fn=CONFIG.liveScoreFunction||'supercoach-sync',base=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`,headers={apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+await commissionerAccessToken()};
    const players={};let count=0,clubs=0;
    for(let i=0;i<AFL_TEAMS.length;i++){
      const [code]=AFL_TEAMS[i];onProgress(i,code);
      const r=await fetch(`${base}?mode=pool&team=${encodeURIComponent(code)}`,{headers});if(!r.ok)throw new Error(`${code} SuperCoach player list failed: ${await r.text()}`);
      const x=await r.json(),found=x.sourceSeason==null?null:Number(x.sourceSeason);
      if(found!==Number(season))throw new Error(found==null?`PEGS couldn't confirm Supercoach.live is showing the ${season} season, so nothing was saved.`:`Supercoach.live is showing ${found}, not ${season}, so the ${season} averages can't be saved any more. Nothing was changed.`);
      clubs++;
      for(const p of (Array.isArray(x.players)?x.players:[])){const key=canonicalPlayerName(p.player),club=normalizeAflCode(p.club)||String(p.club||code).toUpperCase();if(!key)continue;(players[key]=players[key]||[]).push({player:p.player,club,avg:Number(p.average||0),games:p.gamesPlayed==null?null:Number(p.gamesPlayed)});count++;}
    }
    const all={...getSeasonAverages(),[String(season)]:{season:Number(season),capturedAt:new Date().toISOString(),clubCount:clubs,playerCount:count,source:'Supercoach.live',players}};
    await persist('season_averages',all);onProgress(18,'DONE');
    if(backendConfigured())await logCommissioner('SEASON_AVERAGES_SAVED','season_averages',String(season),{season,playerCount:count});
    return all[String(season)];
  }
  const AVG_ATTEMPT_KEY='pegs-season-averages-attempt-v15';
  let autoAveragesBusy=false;
  async function autoSaveSeasonAverages(force=false){
    if(autoAveragesBusy||!backendConfigured()||!commissionerLoggedIn())return null;
    const cycle=rosterCycleState();if(cycle.phase!=='PRESEASON_LIST_PENDING')return null;
    const season=Number(cycle.season)-1;if(!season||getSeasonAverages()[String(season)])return null;
    let last={};try{last=JSON.parse(localStorage.getItem(AVG_ATTEMPT_KEY)||'{}')||{};}catch(_){}
    if(!force&&Number(last.season)===season&&Date.now()-Number(last.at||0)<6*3600*1000)return null;
    autoAveragesBusy=true;
    try{
      const saved=await captureSeasonAverages(season);
      localStorage.setItem(AVG_ATTEMPT_KEY,JSON.stringify({season,at:Date.now(),ok:true}));
      toast(`${season} SuperCoach averages saved automatically (${saved.playerCount} players) for the ${season+1} drafts.`);
      render();if(commissionerDialog?.open)renderCommissionerControls();
      return saved;
    }catch(err){
      localStorage.setItem(AVG_ATTEMPT_KEY,JSON.stringify({season,at:Date.now(),ok:false,error:String(err?.message||err)}));
      return null;
    }finally{autoAveragesBusy=false;}
  }
  function seasonAveragesCardHtml(season){
    const saved=getSeasonAverages()[String(season)];
    return `<section class="card card-pad season-averages-card"><div class="section-title"><div><span class="eyebrow">For the ${season+1} Pre-Season and Rookie drafts</span><h3>${season} SuperCoach averages</h3><p>Coaches sort the draft pool by last season's average. PEGS saves the ${season} averages automatically when the season is closed (Supercoach.live only shows the current season).</p></div><span class="badge ${saved?'green':'amber'}">${saved?'Saved':'Not saved yet'}</span></div>${(()=>{let last={};try{last=JSON.parse(localStorage.getItem(AVG_ATTEMPT_KEY)||'{}')||{};}catch(_){}
      if(saved)return `<p class="muted-copy">${Number(saved.playerCount||0)} players across ${Number(saved.clubCount||0)} clubs · saved ${fmtDate(saved.capturedAt)}.</p>`;
      if(Number(last.season)===season&&last.ok===false)return `<p class="muted-copy">The last automatic try didn't work: ${esc(last.error||'unknown error')}</p><div class="button-row"><button class="secondary-button" id="save-season-averages" data-season="${season}">Try again now</button></div>`;
      return `<p class="muted-copy">PEGS is saving them in the background.</p>`;})()}</section>`;
  }
  let lastAutoRenewals=[];
  // Every Main contract that has expired renews for 3 seasons at the confirmed
  // Pre-Season SuperCoach price. Players not on the SuperCoach list (retired) are
  // left for the Commissioner's delisting. The list may end up illegal: the coach
  // then delists before the window can close.
  function preseasonAutoRenewals(season,master){
    const rosters=effectiveRosters(),now=new Date().toISOString(),out=[],target=Number(season);
    for(const t of D.teams||[]){
      for(const rec of rosters[t.key]||[]){
        if(String(rec.contract||'').toLowerCase()!=='main'||!(Number(rec.contractEnd||0)>0&&Number(rec.contractEnd)<=target))continue;
        const key=canonicalPlayerName(rec.player),sc=(master?.players||[]).find(p=>p.pegsTeam===t.key&&canonicalPlayerName(p.player)===key)||(master?.players||[]).find(p=>canonicalPlayerName(p.player)===key);
        const positions=positionChoices(sc?.position||''),price=Number(sc?.price||0);if(!sc||price<=0||!positions.length)continue;
        const cur=String(rec.position||'').toUpperCase(),pos=positions.includes(cur)?cur:positions[0];
        out.push(addCommissionerAction({type:'Renewal',status:'CONFIRMED',team:t.key,player:rec.player,oldSalary:Number(rec.salary||0),newSalary:price,oldPosition:rec.position||'',newPosition:pos,oldContractEnd:Number(rec.contractEnd||0),contractEnd:target+3,contractTermYears:3,season:target,phase:'Pre-Season',automatic:true,reason:'AUTO_RENEWAL',timestamp:now,detail:`${rec.player}: contract renewed automatically for 3 seasons at ${money(price)} · ${pos}`}));
      }
    }
    return out;
  }
  function preseasonListReset(season){
    const rosters=effectiveRosters(),now=new Date().toISOString(),out=[];
    for(const t of D.teams||[]){
      const rows=rosters[t.key]||[],toField=rows.filter(r=>String(r.contract||'').toLowerCase()==='main'&&r.status!=='Field').map(r=>r.player),toInterchange=rows.filter(r=>String(r.contract||'').toLowerCase()==='rookie'&&r.status!=='Interchange').map(r=>r.player);
      if(!toField.length&&!toInterchange.length)continue;
      out.push(addCommissionerAction({type:'List reset',status:'CONFIRMED',team:t.key,phase:'Pre-Season',season:Number(season),automatic:true,toField,toInterchange,timestamp:now,detail:`Pre-Season list reset: ${[...toField.map(n=>`${n} → Field`),...toInterchange.map(n=>`${n} → Interchange`)].join('; ')}`}));
    }
    return out;
  }
  async function confirmPlayerMasterAndOpenWindow(phase=playerMasterPhaseForCycle()){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const cycle=rosterCycleState(),normalized=normalizedDraftType(phase),r=playerMasterReadiness(normalized,cycle.season);
    if(!r.complete)throw new Error(`Capture a complete 18-club ${normalized} SuperCoach player list before opening the roster window.`);
    if(!playerListSeasonStatus(r.master).ok)throw new Error(`Confirm that this list uses ${cycle.season} SuperCoach prices first (season check), or recapture once SuperCoach has published them.`);
    const check=reconcilePlayerMaster(r.master,effectiveRosters());
    if(Number(check.missing_roster_count||0)>0)throw new Error(`${check.missing_roster_count} PEGS roster player${check.missing_roster_count===1?' still needs':'s still need'} a decision in the name check before this list can be confirmed.`);
    const now=new Date().toISOString(),master=reconcilePlayerMaster({...r.master,status:'CONFIRMED',confirmed_at:now,confirmed_phase:normalized},effectiveRosters());
    savePlayerMaster(master);
    if(backendConfigured())await pushSharedState('player_master',master);
    if(normalized==='Pre-Season'){preseasonListReset(cycle.season);lastAutoRenewals=preseasonAutoRenewals(cycle.season,master);}
    await rebaseDraftPicks(normalized==='Pre-Season'?['Pre-Season','Rookie Draft']:['Mid-Season']);
    const windows=setRosterCyclePhase(normalized==='Mid-Season'?'MIDSEASON_WINDOW_OPEN':'PRESEASON_WINDOW_OPEN',{season:cycle.season,reason:'supercoach_player_list_confirmed'});
    if(backendConfigured())await pushSharedState('proposal_windows',windows);
    if(backendConfigured())await logCommissioner('PLAYER_MASTER_CONFIRMED','player_master',`${cycle.season}-${normalized}`,{season:cycle.season,phase:normalized,playerCount:master.player_count,listedCount:master.listed_count,unlistedCount:master.unlisted_count,missingRosterCount:master.missing_roster_count,capturedAt:master.captured_at});
    return master;
  }
  function remainingPreseasonRookies(rosters=effectiveRosters()){
    const out=[];
    for(const t of D.teams||[]){const players=(rosters[t.key]||[]).filter(r=>String(r.contract||'').toLowerCase()==='rookie').map(r=>r.player);if(players.length)out.push({teamKey:t.key,players});}
    return out;
  }
  async function autoDelistRemainingPreseasonRookies(season){
    const groups=remainingPreseasonRookies();if(!groups.length)return {actions:[],playerCount:0};
    const now=new Date().toISOString(),actions=groups.map(g=>({type:'Delisted',status:'CONFIRMED',team:g.teamKey,phase:'Pre-Season',season:Number(season||rosterCycleState().season),effectiveFromRound:1,players:g.players,automatic:true,reason:'PRESEASON_ROOKIE_EXPIRY',timestamp:now,detail:`Pre-Season automatic Rookie expiry: ${g.players.join(', ')}`}));
    for(const a of actions)addCommissionerAction(a);
    const playerCount=actions.reduce((n,a)=>n+(a.players||[]).length,0);
    await logCommissioner('PRESEASON_ROOKIES_AUTO_DELISTED','roster_cycle',String(season||rosterCycleState().season),{season:Number(season||rosterCycleState().season),playerCount,teams:actions.map(a=>({team:a.team,players:a.players}))});
    return {actions,playerCount};
  }

  async function buildDraftPoolFromPlayerMaster(type){
    const phase=normalizedDraftType(type);if(phase==='Rookie Draft')return draftPoolRecord();
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const cycle=rosterCycleState(),r=playerMasterReadiness(phase,cycle.season);
    if(!r.ready)throw new Error(`The ${phase} SuperCoach master list has not been confirmed.`);
    const now=new Date().toISOString(),master=reconcilePlayerMaster({...r.master,reconciled_at:now,status:'RECONCILED_FOR_DRAFT'},effectiveRosters());savePlayerMaster(master);
    const players=(master.players||[]).filter(p=>!p.listed&&Number(p.price||0)>0&&p.position).map(p=>({player:p.player,club:p.club||'',position:String(p.position).toUpperCase(),price:Number(p.price),startPrice:Number(p.startPrice||p.price||0),average:Number(p.average||0),source:p.source||'Supercoach.live'})).sort((a,b)=>a.player.localeCompare(b.player));
    const season=Number(cycle.season),sessionId=`pool-${season}-${phase.toLowerCase().replace(/[^a-z]+/g,'-')}-${Date.now()}`;
    const rec={session_id:sessionId,season,phase,captured_at:now,source:`Confirmed ${phase} SuperCoach master list · roster window reconciled`,complete:Boolean(master.complete&&master.confirmed_at),club_count:Number(master.club_count||0),player_count:players.length,players};
    if(backendConfigured()){
      const created=await commissionerFetch('/rest/v1/pegs_draft_pools',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify(rec)});draftPoolCache=created?.[0]||rec;
    }else draftPoolCache=rec;
    localStorage.setItem(DRAFT_POOL_KEY,JSON.stringify(draftPoolCache));
    if(backendConfigured())await logCommissioner('DRAFT_POOL_BUILT','draft_pool',sessionId,{season,phase,playerCount:players.length,masterCapturedAt:master.captured_at,masterConfirmedAt:master.confirmed_at,reconciledAt:now});
    return draftPoolCache;
  }

  function activeProposalStatus(status){return ['PENDING','AWAITING_COUNTERPARTY','AWAITING_COMMISSIONER'].includes(String(status||'').toUpperCase());}
  function draftPoolRecord(){
    if(draftPoolCache)return draftPoolCache;
    try{return JSON.parse(localStorage.getItem(DRAFT_POOL_KEY)||'null');}catch(_){return null;}
  }
  async function loadDraftPool(sessionId=''){
    if(!backendConfigured())return draftPoolRecord();
    try{
      const state=getDraftState(),wanted=sessionId||state.poolSessionId||'';
      let path='/rest/v1/pegs_draft_pools?select=*&order=captured_at.desc&limit=1';
      if(wanted)path='/rest/v1/pegs_draft_pools?select=*&session_id=eq.'+encodeURIComponent(wanted)+'&limit=1';
      const rows=await backendFetch(path);draftPoolCache=rows?.[0]||null;if(draftPoolCache)localStorage.setItem(DRAFT_POOL_KEY,JSON.stringify(draftPoolCache));return draftPoolCache;
    }catch(e){console.warn('Draft pool unavailable',e);return draftPoolRecord();}
  }
  function frozenDraftPlayers(){
    const state=getDraftState(),pool=draftPoolRecord();
    if(state.active)return pool&&pool.complete&&(!state.poolSessionId||pool.session_id===state.poolSessionId)?withoutCutOffCopies(pool.players||[]):[];
    return withoutCutOffCopies(pool?.complete?(pool.players||[]):D.playerPool);
  }
  function draftPlayerByName(name){return frozenDraftPlayers().find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(name))||null;}
  async function refreshCurrentDraftPool(type,onProgress=()=>{}){
    onProgress(0,'MASTER');
    const pool=await buildDraftPoolFromPlayerMaster(type);
    onProgress(18,'DONE');
    return pool;
  }
  function draftPoolStatusHtml(type){
    const p=draftPoolRecord(),phase=normalizedDraftType(type),poolPhase=draftPoolPhase(phase),season=draftSeasonFor(phase),match=p&&p.complete&&Number(p.season)===season&&normalizedDraftType(p.phase)===poolPhase;
    if(!match)return `<div class="notice danger"><strong>No reconciled ${esc(poolPhase)} draft pool.</strong> ${phase==='Rookie Draft'?'The Rookie Draft reuses the frozen Pre-Season pool created when the preseason roster window closed.':'Close the roster window first. PEGS will reconcile the confirmed SuperCoach master list against the approved PEGS rosters and automatically create the unlisted-player draft pool.'}</div>`;
    return `<div class="notice success"><strong>Frozen draft pool ready:</strong> ${p.player_count||p.players?.length||0} unlisted SuperCoach players · 18/18 clubs · reconciled ${fmtDate(p.captured_at)} from the confirmed master list. These are the prices and positions used for this draft.</div>`;
  }

  async function syncServerAuthority(){
    // v15: the server rebuilds rosters itself. The website only records the
    // original owners of draft picks (from the ladder) before a draft.
    if(!backendConfigured()||!commissionerLoggedIn()||!v15Ready())return;
    const picks=[...draftPickLedger('Pre-Season'),...draftPickLedger('Mid-Season'),...draftPickLedger('Rookie Draft')].map(p=>({id:p.id,type:p.type,season:p.season,pick:p.pick,round:p.round,originalOwner:p.originalOwner}));
    try{await commissionerRpc('pegs_set_pick_base',{p_picks:picks});}catch(e){console.warn('Draft pick owners not recorded',e);}
  }
  async function logCommissioner(action,entityType='',entityId='',detail={}){if(!commissionerLoggedIn())return;if(captureCtx){captureCtx.logs.push([action,entityType,entityId,detail]);return;}try{await commissionerFetch('/rest/v1/rpc/pegs_log_commissioner_action',{method:'POST',body:JSON.stringify({p_action:action,p_entity_type:entityType,p_entity_id:String(entityId||''),p_detail:detail||{}})});}catch(e){console.warn('Audit log write failed',e);}}

  async function teamAccountAdmin(action,teamKey=''){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const fn=CONFIG.teamAccountFunction||'team-account-admin',r=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`,{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+await commissionerAccessToken(),'Content-Type':'application/json'},body:JSON.stringify({action,teamKey})});
    if(!r.ok)throw new Error((await r.text())||'Team account operation failed');return await r.json();
  }
  async function loadTeamAccounts(){try{const x=await teamAccountAdmin('list');teamAccountsCache=x.accounts||[];}catch(e){console.warn(e);teamAccountsCache=[];}return teamAccountsCache;}
  function credentialsTable(credentials){if(!credentials?.length)return '<div class="notice">No new passwords were generated.</div>';return `<div class="credential-sheet" id="credential-sheet"><div class="credential-head"><span>Coach</span><span>Username</span><span>6-letter password</span></div>${credentials.map(c=>`<div><strong>${esc(c.coachName)}</strong><span>${esc(c.username)}</span><code>${esc(c.password)}</code></div>`).join('')}</div><div class="notice danger"><strong>Copy these now.</strong> Passwords are not stored in PEGS and cannot be displayed again; you can reset a team later.</div>`;}

  function archivedSeasonRound(){const setup=getSeasonSetup();if(Boolean(D.meta.seasonComplete)&&!activeSeasonSetup()&&Number(currentSeason())===Number(D.meta.season||2026))return Number(D.meta.completedThroughRound||D.meta.currentRound||23);return Number(setup?.completedThroughRound||setup?.currentRound||effectiveCurrentRound());}
  function backupDerivedData(){
    return {meta:{league:D.meta.league,season:currentSeason(),round:archivedSeasonRound(),createdAt:new Date().toISOString(),archiveVersion:'14.8.5'},rules:D.rules,teams:D.teams,rosters:effectiveRosters(),ladder:effectiveLadder(),fixtures:effectiveFixtures(),finals:effectiveFinals(),transactions:[...getCommissionerActions().filter(x=>x.status==='CONFIRMED'),...visibleLegacyTransactions()],draftHistory:[...D.draft.filter(d=>!Object.keys(getTransactionReversals()).map(k=>LEGACY_TRANSACTION_META[k]).filter(m=>m?.type==='Drafted'&&m.pick).some(m=>Number(m.pick)===Number(d.pick)&&m.team===d.team&&canonicalPlayerName(m.players?.[0]||'')===canonicalPlayerName(d.player))),...getCommissionerActions().filter(x=>x.type==='Drafted'&&x.status==='CONFIRMED')],pickOwnership:{preSeason:draftPickLedger('Pre-Season'),rookieDraft:draftPickLedger('Rookie Draft'),midSeason:draftPickLedger('Mid-Season')},honours:D.honours};
  }
  async function syncBackups(){if(!commissionerLoggedIn())return [];try{backupCache=await commissionerFetch('/rest/v1/pegs_backups?select=id,created_at,season,round,label,reason&order=created_at.desc&limit=100')||[];}catch(e){console.warn(e);backupCache=[];}return backupCache;}
  async function createServerBackup(reason='MANUAL',label=''){
    cancelPendingAutoBackup();
    const id=await commissionerRpc('pegs_create_backup',{p_label:label,p_reason:reason,p_derived:backupDerivedData()});await syncBackups();return id;
  }
  async function getBackupSnapshot(id){const rows=await commissionerFetch('/rest/v1/pegs_backups?select=*&id=eq.'+encodeURIComponent(id)+'&limit=1');if(!rows?.[0])throw new Error('Restore point not found.');return rows[0];}
  function downloadBlob(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}
  let localExcelWriterPromise=null;
  async function ensureLocalExcelWriter(){
    if(globalThis.PEGS_XLSX?.buildWorkbook)return globalThis.PEGS_XLSX;
    if(!localExcelWriterPromise)localExcelWriterPromise=new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src='./vendor/pegs-xlsx.js';sc.onload=()=>globalThis.PEGS_XLSX?.buildWorkbook?resolve(globalThis.PEGS_XLSX):reject(new Error('Local Excel writer did not initialise.'));sc.onerror=()=>reject(new Error('Local Excel writer could not be loaded.'));document.head.appendChild(sc);});
    return localExcelWriterPromise;
  }
  let legacyArchiveLoadPromise=null;
  async function ensureLegacyArchiveLoaded(){
    if(D.legacyArchive)return D.legacyArchive;
    if(typeof window.PEGS_BOOT?.history==='function'){if(!legacyArchiveLoadPromise)legacyArchiveLoadPromise=window.PEGS_BOOT.history().then(x=>{D.legacyArchive=x;globalThis.PEGS_LEGACY_ARCHIVE=x;return x;}).catch(e=>{legacyArchiveLoadPromise=null;throw e;});return legacyArchiveLoadPromise;}
    if(globalThis.PEGS_LEGACY_ARCHIVE){D.legacyArchive=globalThis.PEGS_LEGACY_ARCHIVE;return D.legacyArchive;}
    if(!legacyArchiveLoadPromise)legacyArchiveLoadPromise=new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src='./legacy-archive-data.js';sc.onload=()=>{if(globalThis.PEGS_LEGACY_ARCHIVE){D.legacyArchive=globalThis.PEGS_LEGACY_ARCHIVE;resolve(D.legacyArchive);}else reject(new Error('Legacy archive data did not initialise.'));};sc.onerror=()=>reject(new Error('Legacy archive data could not be loaded.'));document.head.appendChild(sc);});
    return legacyArchiveLoadPromise;
  }
  function completedWorkbookSeasonResults(){
    const existing=getSeasonResults(),out={...existing},season=String(Number(D.meta.season||2026));
    if(!D.meta.seasonComplete)return out;
    const rounds={};
    const maxRound=Number(D.meta.completedThroughRound||D.meta.currentRound||23);
    for(let round=1;round<=maxRound;round++){
      const teamScores={...(D.roundTotals?.[String(round)]||{})},players={};
      for(const t of D.teams||[]){
        players[t.key]=(D.roundScores?.[String(round)]?.[t.key]||[]).filter(p=>String(p.status||'Field').toLowerCase()==='field').map(p=>({...p,scoreSource:p.scoreSource||'2026 completed workbook archive'}));
      }
      rounds[String(round)]={round,teamScores,players,finalizedAt:'2026-09-20T00:00:00+10:00',topPlayers:Number(D.roundSchedule?.[String(round)]?.topPlayers||D.roundSchedule?.[String(round)]?.aflTeamsPlaying||D.meta.topPlayersDefault||18),feedGames:{archived:true,source:'Completed 2026 workbook'}};
    }
    out[season]=rounds;return out;
  }
  function recoveryStateSnapshot(){
    const archived=Boolean(D.meta.seasonComplete)&&Number(currentSeason())===Number(D.meta.season||2026),setup=archived?normalizeSeasonSetup(legacySeasonSetup()):getSeasonSetup(),results=archived?completedWorkbookSeasonResults():getSeasonResults();
    return {score_overrides:getOverrides(),selection_overrides:getSelectionOverrides(),commissioner_actions:getCommissionerActions(),transaction_reversals:getTransactionReversals(),draft_state:getDraftState(),proposal_windows:getProposalWindows(),scoring_snapshots:getScoringSnapshots(),player_master:getPlayerMaster(),figurehead_overrides:getFigureheadOverrides(),season_setup:setup,season_results:results,live_feed:archived?{}:getLiveFeed(),opening_bank:getOpeningBank(),archive_model:{version:'14.8.5',baselineCleaned:true,rosterCycleCaptured:true,playerMasterCaptured:true}};
  }
  async function syncCompletedSeasonRecoveryState(){
    if(backendConfigured())return false; // v15: the 2026 record comes from the bundled league data
    if(!backendConfigured()||!commissionerLoggedIn()||!D.meta.seasonComplete||Number(currentSeason())!==Number(D.meta.season||2026))return false;
    const state=recoveryStateSnapshot(),now=new Date().toISOString(),rows=[{key:'season_setup',value:state.season_setup,updated_at:now},{key:'season_results',value:state.season_results,updated_at:now},{key:'live_feed',value:{},updated_at:now}];
    await commissionerFetch('/rest/v1/pegs_state?on_conflict=key',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(rows)});
    localStorage.setItem(SEASON_SETUP_KEY,JSON.stringify(state.season_setup));localStorage.setItem(SEASON_RESULTS_KEY,JSON.stringify(state.season_results));localStorage.setItem(LIVE_FEED_KEY,'{}');return true;
  }
  function backupProposalRecords(){
    return (proposalCache||[]).map(p=>({
      id:p.id??p.local_id??null,created_at:p.created_at||p.createdAt||new Date().toISOString(),type:p.type||'',phase:p.phase||'',
      proposer_team:p.proposer_team||p.proposerTeam||'',counterparty_team:p.counterparty_team||p.counterpartyTeam||null,payload:p.payload||{},
      status:p.status||'PENDING',commissioner_note:p.commissioner_note||p.commissionerNote||'',decided_at:p.decided_at||p.decidedAt||null,
      counterparty_decided_at:p.counterparty_decided_at||p.counterpartyDecidedAt||null,counterparty_user_id:p.counterparty_user_id||p.counterpartyUserId||null
    }));
  }
  function backupPickAuthorityRecords(){
    const raw=[...draftPickLedger('Pre-Season'),...draftPickLedger('Mid-Season')],seen=new Map(),stamp=new Date().toISOString();
    for(const p of raw){
      const pickId=String(p.pick_id||p.id||'').trim();if(!pickId)continue;
      seen.set(pickId,{pick_id:pickId,phase:p.phase||p.type||'',season:Number(p.season||0),pick:Number(p.pick||0),round:Number(p.round||0),original_owner:p.original_owner||p.originalOwner||'',owner:p.owner||'',updated_at:p.updated_at||p.updatedAt||stamp});
    }
    return [...seen.values()];
  }
  function currentLocalRecoverySnapshot(){
    return {schemaVersion:14,createdAt:new Date().toISOString(),state:recoveryStateSnapshot(),proposals:backupProposalRecords(),draftPools:draftPoolCache?[draftPoolCache]:[],rosterAuthority:effectiveRosters(),pickAuthority:backupPickAuthorityRecords(),auditLog:auditCache||[],derived:backupDerivedData()};
  }
  async function ensure2026ArchiveBaseline(){
    if(backendConfigured())return false; // v15: never replaces existing restore points
    if(!commissionerLoggedIn()||!backendConfigured()||!D.meta.seasonComplete||activeSeasonSetup()||Number(currentSeason())!==Number(D.meta.season||2026))return false;
    try{
      const marker=await commissionerFetch('/rest/v1/pegs_state?select=value&key=eq.archive_model&limit=1'),mark=marker?.[0]?.value||{};
      if(mark?.baselineCleaned===true&&mark?.rosterCycleCaptured===true&&mark?.playerMasterCaptured===true)return false;
      cancelPendingAutoBackup();await syncCompletedSeasonRecoveryState();await Promise.all([syncProposals(),loadDraftPool(),syncAudit()]);
      const snapshot=currentLocalRecoverySnapshot(),season=Number(D.meta.season||2026),round=Number(D.meta.completedThroughRound||D.meta.currentRound||23),label=`Round ${round} · ${season} season closed`;
      await commissionerFetch('/rest/v1/rpc/pegs_replace_backups_with_snapshot',{method:'POST',body:JSON.stringify({p_label:label,p_reason:'ROUND_FINALIZED',p_snapshot:snapshot})});
      await commissionerFetch('/rest/v1/pegs_state?on_conflict=key',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({key:'archive_model',value:snapshot.state.archive_model,updated_at:new Date().toISOString()})});
      await syncBackups();return true;
    }catch(e){console.warn('2026 archive baseline migration failed',e);throw new Error((e.message||'Archive baseline migration failed.')+' Run V14_7_5_ARCHIVE_MODEL.sql in Supabase, then refresh Data & Recovery.');}
  }
  function archiveJson(value){try{return JSON.stringify(value??null);}catch(_){return String(value??'');}}
  function archiveTeamName(key){const t=team(key);return {TeamKey:String(key||''),Franchise:t.name||key,Coach:t.owner||key};}
  function backupSheetRows(snapshot){
    const d=snapshot?.derived||{},state=snapshot?.state||{},legacy=D.legacyArchive||globalThis.PEGS_LEGACY_ARCHIVE||{},staticSeason=Number(D.meta.season||2026),current=Number(d.meta?.season||state.season_setup?.season||currentSeason()),seasonResults=state.season_results||{};
    const guide=[
      {Sheet:'League Summary',Purpose:'Archive metadata and restore-point context'},
      {Sheet:'Rules',Purpose:'League caps, list limits and competition rules'},
      {Sheet:'Teams',Purpose:'Franchises, coaches and current cap/list summary'},
      {Sheet:'Team Lists',Purpose:'Current authoritative rosters and contracts'},
      {Sheet:'Roster History',Purpose:'Consolidated historical roster states and legacy roster backups'},
      {Sheet:'Fixtures',Purpose:'Historical 2026 and current PEGS head-to-head fixtures'},
      {Sheet:'Round Schedule',Purpose:'AFL participation/byes and number of PEGS scores counted'},
      {Sheet:'Round Results',Purpose:'Official team totals for every archived round'},
      {Sheet:'Legacy Round Totals',Purpose:'Original Team Round Totals and backup-source values retained for audit'},
      {Sheet:'Player Scores',Purpose:'Official PEGS player-level round scores, including completed 2026 corrections'},
      {Sheet:'PEGS Score Source',Purpose:'Raw Team Round Scores records from the legacy workbook'},
      {Sheet:'AFL Score History',Purpose:'Complete AFL Player_Scores history from the legacy workbook'},
      {Sheet:'Ladder',Purpose:'Current ladder snapshot'},
      {Sheet:'Finals',Purpose:'Official finals matchups, scores and winners'},
      {Sheet:'GF History Summary',Purpose:'Historical Grand Final team totals from the legacy workbook'},
      {Sheet:'GF Player History',Purpose:'Historical player-level Grand Final scorecards from the legacy workbook'},
      {Sheet:'Honours',Purpose:'Historical premiers, runners-up and wooden spoons'},
      {Sheet:'Legacy Rulebook',Purpose:'Written clauses preserved from the original legacy workbook for historical reference'},
      {Sheet:'Team Identity History',Purpose:'Former franchise names, former coaches and legacy SuperCoach payment records'},
      {Sheet:'Delisting History',Purpose:'Normalized 2018-2026 delisting history from all legacy period blocks'},
      {Sheet:'Trade History',Purpose:'Normalized 2019-2026 trade history, one row per player or pick movement'},
      {Sheet:'Legacy Draft History',Purpose:'Normalized 2018-2026 pre-season, rookie and mid-season draft history'},
      {Sheet:'Weekly Player History',Purpose:'Week 1-23 source records preserving player prices, scores and value metrics'},
      {Sheet:'Workbook Map',Purpose:'Maps every sheet in the old workbook to its consolidated archive destination'},
      {Sheet:'Transactions',Purpose:'Official trades, delistings, swaps and rookie elevations'},
      {Sheet:'Legacy Transaction Source',Purpose:'Detailed source fields from the old swap/delist/trade/elevation logs'},
      {Sheet:'Draft History',Purpose:'Official historical and current draft selections'},
      {Sheet:'Draft Source Log',Purpose:'Raw Draft_Log selections retained from the legacy workbook'},
      {Sheet:'Draft Order History',Purpose:'Legacy draft order, pass/display state and recorded selection'},
      {Sheet:'Draft Timing',Purpose:'Legacy draft pick start times'},
      {Sheet:'Draft Pick Ownership',Purpose:'Current pre-season and mid-season pick ownership'},
      {Sheet:'Player Master',Purpose:'Legacy player master, prices, positions and status'},
      {Sheet:'Season Settings',Purpose:'Current season setup and fixture configuration'},
      {Sheet:'Proposals',Purpose:'Team proposals captured in the restore point'},
      {Sheet:'Draft Pools',Purpose:'Frozen draft-pool snapshots'},
      {Sheet:'Audit Log',Purpose:'Commissioner and team activity history'},
      {Sheet:'System State',Purpose:'Every persisted PEGS state object as JSON for audit/recovery'},
      {Sheet:'Recovery Snapshot',Purpose:'Complete machine-readable restore snapshot split across Excel rows'}
    ];
    const summary=[{League:d.meta?.league||D.meta.league,ArchiveVersion:'14.7.5',SnapshotCreated:snapshot?.createdAt||d.meta?.createdAt||new Date().toISOString(),CurrentSeason:current,CurrentRound:Number(d.meta?.round||state.season_setup?.currentRound||effectiveCurrentRound()),LegacyWorkbookSeason:staticSeason,LegacyWorkbook:D.meta.generatedFrom||'PEGS legacy workbook',SeasonStatus:current===staticSeason?(D.meta.seasonStatus||''):(state.season_setup?.status||'ACTIVE'),Premier:current===staticSeason?team(D.meta.premier).name:'',RunnerUp:current===staticSeason?team(D.meta.runnerUp).name:''}];
    const rules=[];for(const [k,v] of Object.entries(D.rules||{})){if(k==='positionMax'){for(const [pos,max] of Object.entries(v||{}))rules.push({Category:'Position maximum',Setting:pos,Value:max});}else if(k==='notes'){(v||[]).forEach((note,i)=>rules.push({Category:'Rule note',Setting:`Note ${i+1}`,Value:note}));}else rules.push({Category:'League rule',Setting:k,Value:typeof v==='object'?archiveJson(v):v});}for(const [k,v] of Object.entries(D.settings||{}))rules.push({Category:`${staticSeason} workbook setting`,Setting:k,Value:typeof v==='object'?archiveJson(v):v});if(D.openingRound){rules.push({Category:`${staticSeason} Opening Round archive`,Setting:'Historical only',Value:Boolean(D.openingRound.historicalOnly)});rules.push({Category:`${staticSeason} Opening Round archive`,Setting:'AFL teams playing',Value:Number(D.openingRound.aflTeamsPlaying||0)});rules.push({Category:`${staticSeason} Opening Round archive`,Setting:'Banking note',Value:D.openingRound.bankingNote||''});rules.push({Category:`${staticSeason} Opening Round archive`,Setting:'Bye banks',Value:archiveJson(D.openingRound.byeBanks||{})});rules.push({Category:`${staticSeason} Opening Round archive`,Setting:'Retired after season',Value:Number(D.openingRound.retiredAfterSeason||staticSeason)});}for(const [k,v] of Object.entries(legacy.draftSettings||{}))rules.push({Category:`${staticSeason} legacy draft setting`,Setting:k,Value:typeof v==='object'?archiveJson(v):v});(legacy.consolidationNotes||[]).forEach((note,i)=>rules.push({Category:'Archive consolidation',Setting:`Note ${i+1}`,Value:note}));
    const teams=(D.teams||[]).map(t=>({TeamKey:t.key,Coach:t.owner,Franchise:t.name,Code:t.code,MainSalary:Number(t.caps?.main||0),FieldSalary:Number(t.caps?.field||0),RookieSalary:Number(t.caps?.rookie||0),FieldPlayers:Number(t.counts?.field||0),InterchangePlayers:Number(t.counts?.interchange||0),DEF:Number(t.counts?.DEF||0),MID:Number(t.counts?.MID||0),FWD:Number(t.counts?.FWD||0),RUC:Number(t.counts?.RUC||0)}));
    const teamLists=[];for(const [k,rows] of Object.entries(d.rosters||effectiveRosters()))for(const p of rows||[])teamLists.push({...archiveTeamName(k),Player:p.player,AFLClub:p.club,Position:p.position,Contract:p.contract,Salary:Number(p.salary||0),ContractEnd:p.contractEnd,ListLocation:p.status});
    const rosterHistory=(legacy.rosterHistory||[]).map(x=>({Season:staticSeason,Round:x.round??'',...archiveTeamName(x.team),Player:x.player||'',AFLClub:x.club||'',Position:x.position||'',Contract:x.contract||'',Salary:x.salary??'',ContractEnd:x.contractEnd??'',ListLocation:x.status||'',LegacySource:x.source||''}));
    const fixtures=[];const fixtureSeen=new Set();const addFixture=(season,f)=>{const key=[season,f.round,f.home,f.away].join('|');if(fixtureSeen.has(key))return;fixtureSeen.add(key);fixtures.push({Season:Number(season),Round:Number(f.round),...archiveTeamName(f.home),OpponentKey:f.away,Opponent:team(f.away).name,OpponentCoach:team(f.away).owner,FinalType:f.finalType||''});};(D.fixtures||[]).forEach(f=>addFixture(staticSeason,f));if(current!==staticSeason)(d.fixtures||[]).forEach(f=>addFixture(current,f));
    const roundSchedule=[];if(D.openingRound)roundSchedule.push({Season:staticSeason,Round:0,Label:D.openingRound.label||'Opening Round',AFLTeamsPlaying:Number(D.openingRound.aflTeamsPlaying||0),PEGSPlayersCounted:0,ByeClubs:'',BankedToRounds:Object.entries(D.openingRound.byeBanks||{}).map(([r,clubs])=>`R${r}: ${(clubs||[]).join(', ')}`).join(' | '),Source:'Legacy workbook · historical only'});for(const [round,rec] of Object.entries(D.roundSchedule||{}))roundSchedule.push({Season:staticSeason,Round:Number(round),Label:`Round ${round}`,AFLTeamsPlaying:Number(rec.aflTeamsPlaying||rec.topPlayers||18),PEGSPlayersCounted:Number(rec.topPlayers||rec.aflTeamsPlaying||18),ByeClubs:'',BankedToRounds:'',Source:'Legacy workbook'});for(const r of state.season_setup?.rounds||[]){const season=Number(state.season_setup?.season||current);if(season===staticSeason&&roundSchedule.some(x=>x.Season===season&&x.Round===Number(r.round)))continue;roundSchedule.push({Season:season,Round:Number(r.round),Label:`Round ${r.round}`,AFLTeamsPlaying:Number(r.aflTeamsPlaying||18),PEGSPlayersCounted:Number(r.aflTeamsPlaying||18),ByeClubs:(r.byeClubs||[]).join(', '),BankedToRounds:'',Source:state.season_setup?.fixtureSource||'Season setup'});}
    const resultMap=new Map(),scoreMap=new Map();const putResult=row=>resultMap.set([row.Season,row.Round,row.TeamKey].join('|'),row),putScore=row=>scoreMap.set([row.Season,row.Round,row.TeamKey,canonicalPlayerName(row.Player)].join('|'),row);
    for(const [round,rr] of Object.entries(D.roundTotals||{}))for(const [k,score] of Object.entries(rr||{}))putResult({Season:staticSeason,Round:Number(round),...archiveTeamName(k),Score:Number(score||0),TopPlayers:Number(D.roundSchedule?.[String(round)]?.topPlayers||D.meta.topPlayersDefault||18),FinalizedAt:'',Source:'Legacy workbook'});
    for(const [round,teamsByKey] of Object.entries(D.roundScores||{}))for(const [k,ps] of Object.entries(teamsByKey||{}))for(const p of ps||[])putScore({Season:staticSeason,Round:Number(round),...archiveTeamName(k),Player:p.player,Position:p.position,AFLClub:p.club,Score:Number(p.score||0),Projected:Number(p.projected||0),Status:p.status||'',Source:p.scoreSource||'Legacy workbook'});
    for(const [season,rounds] of Object.entries(seasonResults||{}))for(const [round,rr] of Object.entries(rounds||{})){for(const [k,score] of Object.entries(rr.teamScores||{}))putResult({Season:Number(season),Round:Number(round),...archiveTeamName(k),Score:Number(score||0),TopPlayers:Number(rr.topPlayers||0),FinalizedAt:rr.finalizedAt||'',Source:'PEGS finalised result'});for(const [k,ps] of Object.entries(rr.players||{}))for(const p of ps||[])putScore({Season:Number(season),Round:Number(round),...archiveTeamName(k),Player:p.player,Position:p.position,AFLClub:p.club,Score:Number(p.score||0),Projected:Number(p.projected||0),Status:p.status||'',Source:p.scoreSource||'PEGS finalised result'});}
    const roundResults=[...resultMap.values()].sort((a,b)=>a.Season-b.Season||a.Round-b.Round||a.TeamKey.localeCompare(b.TeamKey)),playerScores=[...scoreMap.values()].sort((a,b)=>a.Season-b.Season||a.Round-b.Round||a.TeamKey.localeCompare(b.TeamKey)||a.Player.localeCompare(b.Player));
    const legacyRoundTotals=(legacy.roundTotalSource||[]).map(x=>({Season:staticSeason,Round:Number(x.round||0),...archiveTeamName(x.team),Score:x.total??'',LegacySource:x.source||''}));
    const pegsScoreSource=(legacy.pegsScoreSource||[]).map(x=>({Season:staticSeason,Round:Number(x.round||0),...archiveTeamName(x.team),Player:x.player||'',Position:x.position||'',AFLClub:x.club||'',Score:x.score??'',Projected:x.projected??'',Status:x.status||'',LegacySource:'Team Round Scores'}));
    const aflScoreHistory=(legacy.aflPlayerScoreHistory||[]).map(x=>({Season:staticSeason,Round:Number(x.round||0),Player:x.player||'',AFLClub:x.club||'',Score:x.score??''}));
    const ladder=(d.ladder||effectiveLadder()).map(x=>({Season:current,Position:Number(x.position||0),...archiveTeamName(x.team),Played:Number(x.played||0),Wins:Number(x.wins||0),Losses:Number(x.losses||0),Draws:Number(x.draws||0),Points:Number(x.points||0),For:Number(x.for||0),Against:Number(x.against||0),Percentage:Number(x.percentage||0)}));
    const finals=[];const finalSeen=new Set(),addFinal=(season,x)=>{if(!x?.home)return;const key=[season,x.round,x.home,x.away||''].join('|');if(finalSeen.has(key))return;finalSeen.add(key);finals.push({Season:Number(season),Round:Number(x.round||0),Type:x.label||x.finalType||'',HomeKey:x.home,HomeTeam:team(x.home).name,HomeCoach:team(x.home).owner,AwayKey:x.away||'',AwayTeam:x.away?team(x.away).name:'',AwayCoach:x.away?team(x.away).owner:'',HomeScore:Number.isFinite(Number(x.homeScore))?Number(x.homeScore):'',AwayScore:Number.isFinite(Number(x.awayScore))?Number(x.awayScore):'',WinnerKey:x.winner||'',Winner:x.winner?team(x.winner).name:''});};(D.finals||[]).forEach((x,i)=>addFinal(staticSeason,{...x,label:Number(x.round)===23?'Grand Final':Number(x.round)===22?'Preliminary Final':i===0?'Qualifying Final':'Elimination Final'}));if(current!==staticSeason)(d.finals||[]).forEach(x=>addFinal(current,x));
    const honours=(d.honours||D.honours||[]).map(x=>({...x}));
    const gfHistorySummary=(legacy.grandFinalSummary||[]).map(x=>({Season:Number(x.season||x.sourceYear||0),SourceYear:Number(x.sourceYear||0),Block:Number(x.block||0),TeamA:x.teamA||'',TeamB:x.teamB||'',TeamATotal:x.teamATotal??'',TeamBTotal:x.teamBTotal??'',Winner:x.winner||''}));
    const gfPlayerHistory=(legacy.grandFinalPlayerHistory||[]).map(x=>({Season:Number(x.season||x.sourceYear||0),SourceYear:Number(x.sourceYear||0),Block:Number(x.block||0),Team:x.team||'',Opponent:x.opponent||'',Side:x.side||'',Player:x.player||'',Score:x.score??'',Counted:Boolean(x.counted),TeamTotal:x.teamTotal??'',Winner:x.winner||''}));
    const legacyRulebook=(legacy.writtenRules||[]).map(x=>({Section:x.section||'',Clause:x.clause??'',Rule:x.text||'',SourceRow:x.sourceRow??''}));
    const teamIdentityHistory=(legacy.teamIdentityHistory||[]).map(x=>({Coach:x.coach||'',Franchise:x.teamName||'',SuperCoachPayment:x.scPayment??'',FormerTeamNames:x.formerTeamNames||'',FormerCoaches:x.formerCoaches||'',SourceRow:x.sourceRow??''}));
    const delistingHistory=(legacy.delistingHistory||[]).map(x=>({Season:x.season??'',Phase:x.phase||'',Period:x.period||'',Coach:x.coach||'',Player:x.player||'',Position:x.position||'',Price:x.price??'',LegacySource:x.source||'',SourceRow:x.sourceRow??''}));
    const tradeHistoryAll=(legacy.tradeHistoryAll||[]).map(x=>({Season:x.season??'',Phase:x.phase||'',Period:x.period||'',TradeNo:x.tradeNo??'',OriginalTeam:x.originalTeam||'',Asset:x.asset||'',Price:x.price??'',Position:x.position||'',ContractExpiry:x.contractExpiry??'',NewTeam:x.newTeam||'',LegacySource:x.source||'',SourceRow:x.sourceRow??''}));
    const legacyDraftHistory=(legacy.draftHistoryAll||[]).map(x=>({Season:x.season??'',Phase:x.phase||'',Period:x.period||'',PickOrType:x.pickOrType??'',Coach:x.coach||'',Player:x.player||'',Position:x.position||'',Price:x.price??'',Status:x.status||'',LegacySource:x.source||'',SourceRow:x.sourceRow??''}));
    const weeklyPlayerHistory=(legacy.weeklyPlayerHistory||[]).map(x=>({Round:Number(x.round||0),Rank:x.rank??'',Player:x.player||'',AFLClub:x.club||'',Price:x.price??'',ReferencePrice:x.referencePrice??'',Score:x.score??'',PointsPer100k:x.pointsPer100k??'',LegacySource:x.source||'',SourceRow:x.sourceRow??''}));
    const workbookMap=(legacy.workbookMap||[]).map(x=>({LegacySheet:x.sheet||'',Rows:Number(x.rows||0),Columns:Number(x.columns||0),Classification:x.classification||'',ConsolidatedInto:x.consolidatedInto||''}));
    const transactions=(d.transactions||[]).map(x=>{const stampedYear=Number(String(x.timestamp||x.createdAt||'').slice(0,4));return {Timestamp:x.timestamp||x.createdAt||'',Season:Number(x.season||(stampedYear>=2000?stampedYear:staticSeason)),Round:Number(x.round||0)||'',Type:x.type||'',Team:x.team||x.teamA||'',TeamName:x.team?team(x.team).name:x.teamA?team(x.teamA).name:'',Counterparty:x.teamB||'',CounterpartyName:x.teamB?team(x.teamB).name:'',Player:x.player||'',Detail:x.detail||'',Status:x.status||'',RawJSON:archiveJson(x)};});
    const legacyTransactionSource=(legacy.transactionSourceLog||[]).map(x=>({Source:x.source||'',Timestamp:x.timestamp||'',Year:x.year??'',Type:x.type||'',Round:x.round??'',Team:x.team||'',Counterparty:x.counterparty||'',Player:x.player||'',PlayerIn:x.playerIn||'',PlayerOut:x.playerOut||'',Position:x.position||'',PlayersSent:x.playersSent||'',PlayersReceived:x.playersReceived||'',PicksSent:x.picksSent??'',PicksReceived:x.picksReceived??'',Status:x.status||'',OldContract:x.oldContract||'',NewContract:x.newContract||'',OldSalary:x.oldSalary??'',NewSalary:x.newSalary??'',OldContractEnd:x.oldContractEnd??'',NewContractEnd:x.newContractEnd??'',PerformedBy:x.performedBy||'',SourceID:x.sourceId||''}));
    const draftHistory=(d.draftHistory||[]).map(x=>({Year:Number(x.year||x.draftSeason||current),Type:x.type||x.phase||'',Pick:Number(x.pick||0),Team:x.team||'',TeamName:x.team?team(x.team).name:'',Coach:x.team?team(x.team).owner:'',Player:x.player||'',AFLClub:x.club||'',Position:x.position||'',Contract:x.contract||'',Salary:Number(x.salary||0),Timestamp:x.timestamp||'',RawJSON:archiveJson(x)}));
    const draftSourceLog=(legacy.draftSourceLog||[]).map(x=>({Year:x.year??'',Type:x.type||'',Pick:x.pick??'',Team:x.team||'',TeamName:x.team?team(x.team).name:'',Player:x.player||'',AFLClub:x.club||'',Position:x.position||'',Contract:x.contract||'',Salary:x.salary??'',Timestamp:x.timestamp||'',LegacySource:'Draft_Log'}));
    const draftOrderHistory=(legacy.draftOrderHistory||[]).map(x=>({Season:staticSeason,Pick:Number(x.pick||0),Team:x.team||'',TeamName:x.team?team(x.team).name:'',DisplayNameOrPass:x.displayNameOrPass||'',Flag:x.flag??'',RecordedSelection:x.selectedPlayer||''}));
    const draftTiming=(legacy.draftTimerHistory||[]).map(x=>({Season:staticSeason,Pick:Number(x.pick||0),StartTime:x.startTime||''}));
    const pickOwnership=[...(d.pickOwnership?.preSeason||[]),...(d.pickOwnership?.midSeason||[])].map(x=>({Season:Number(x.season||current),Phase:x.type||x.phase||'',Pick:Number(x.pick||0),Round:Number(x.round||0),OriginalOwner:x.originalOwner||'',OriginalOwnerName:x.originalOwner?team(x.originalOwner).name:'',Owner:x.owner||'',OwnerName:x.owner?team(x.owner).name:'',PickID:x.id||x.pick_id||''}));
    const poolByPlayer=new Map((D.playerPool||[]).map(p=>[canonicalPlayerName(p.player),p])),masterNames=new Set(),playerMaster=[];for(const src of legacy.playerStatusSource||[]){const p=poolByPlayer.get(canonicalPlayerName(src.player))||{};masterNames.add(canonicalPlayerName(src.player));playerMaster.push({Player:src.player||p.player||'',AFLClub:src.club||p.club||'',CurrentPrice:src.currentPrice??p.price??'',OpeningPrice:src.startPrice??p.startPrice??'',Position:src.position||p.position||'',PlayerStatus:src.playerStatus||p.playerStatus||'',Average:p.average??'',Last3:p.last3??'',Last5:p.last5??'',Rostered:Boolean(p.rostered)});}for(const p of D.playerPool||[]){if(masterNames.has(canonicalPlayerName(p.player)))continue;playerMaster.push({Player:p.player,AFLClub:p.club,CurrentPrice:p.price??'',OpeningPrice:p.startPrice??'',Position:p.position,PlayerStatus:p.playerStatus||'',Average:p.average??'',Last3:p.last3??'',Last5:p.last5??'',Rostered:Boolean(p.rostered)});}const liveMaster=state.player_master;if(Array.isArray(liveMaster?.players)&&liveMaster.players.length){playerMaster.splice(0,playerMaster.length,...liveMaster.players.map(p=>({Player:p.player||'',AFLClub:p.club||'',CurrentPrice:Number(p.price||0)||'',OpeningPrice:Number(p.startPrice||0)||'',Position:p.position||'',PlayerStatus:p.listingStatus|| (p.listed?'LISTED':'UNLISTED'),Average:Number(p.average||0)||'',Last3:'',Last5:'',Rostered:Boolean(p.listed),PEGSTeam:p.pegsTeam||'',PEGSContract:p.pegsContract||'',PEGSListStatus:p.pegsListStatus||'',PEGSSalary:Number(p.pegsSalary||0)||'',PEGSPosition:p.pegsPosition||'',ContractEnd:Number(p.pegsContractEnd||0)||'',MasterPhase:liveMaster.phase||'',MasterSeason:Number(liveMaster.season||0)||'',CapturedAt:liveMaster.captured_at||'',ConfirmedAt:liveMaster.confirmed_at||'',ReconciledAt:liveMaster.reconciled_at||''})));}
    const seasonSettings=[{Season:Number(state.season_setup?.season||current),Active:Boolean(state.season_setup?.active),Status:state.season_setup?.status||'',CurrentRound:Number(state.season_setup?.currentRound||current),CompletedThroughRound:Number(state.season_setup?.completedThroughRound||0),RegularRounds:Number(state.season_setup?.pegsRegularRounds||20),LiveScoringEnabled:state.season_setup?.liveScoringEnabled!==false,FixtureSource:state.season_setup?.fixtureSource||'',FixtureRetrievedAt:state.season_setup?.fixtureRetrievedAt||'',UpdatedAt:state.season_setup?.updatedAt||'',FullSetupJSON:archiveJson(state.season_setup||{})}];
    const proposals=(snapshot?.proposals||[]).map(p=>({ID:p.id||'',CreatedAt:p.created_at||p.createdAt||'',Type:p.type||'',Phase:p.phase||'',Proposer:p.proposer_team||p.proposerTeam||'',Counterparty:p.counterparty_team||p.counterpartyTeam||'',Status:p.status||'',DecidedAt:p.decided_at||p.decidedAt||'',PayloadJSON:archiveJson(p.payload||{}),RawJSON:archiveJson(p)}));
    const draftPools=[],draftPoolPlayers=[];for(const pool of snapshot?.draftPools||[]){draftPools.push({SessionID:pool.session_id||pool.sessionId||'',Season:Number(pool.season||0),Phase:pool.phase||'',CapturedAt:pool.captured_at||pool.capturedAt||'',Source:pool.source||'',Complete:Boolean(pool.complete),ClubCount:Number(pool.club_count||pool.clubCount||0),PlayerCount:Number(pool.player_count||pool.playerCount||((pool.players||[]).length))});for(const p of pool.players||[])draftPoolPlayers.push({SessionID:pool.session_id||pool.sessionId||'',Season:Number(pool.season||0),Phase:pool.phase||'',Player:p.player||p.name||'',AFLClub:p.club||'',Position:p.position||'',Price:Number(p.price||p.salary||0),RawJSON:archiveJson(p)});}
    const auditLog=(snapshot?.auditLog||[]).map(a=>({ID:a.id||'',CreatedAt:a.created_at||a.createdAt||'',ActorRole:a.actor_role||a.actorRole||'',ActorTeam:a.actor_team||a.actorTeam||'',Action:a.action||'',EntityType:a.entity_type||a.entityType||'',EntityID:a.entity_id||a.entityId||'',DetailJSON:archiveJson(a.detail||{})}));
    const systemState=[];for(const [key,value] of Object.entries(state||{})){const text=archiveJson(value);for(let i=0,part=1;i<Math.max(1,text.length);i+=30000,part++)systemState.push({StateKey:key,Part:part,JSON:text.slice(i,i+30000)});}
    const snapshotText=archiveJson(snapshot),recoverySnapshot=[];for(let i=0,part=1;i<snapshotText.length;i+=30000,part++)recoverySnapshot.push({Part:part,JSON:snapshotText.slice(i,i+30000)});
    return {guide,summary,rules,teams,teamLists,rosterHistory,fixtures,roundSchedule,roundResults,legacyRoundTotals,playerScores,pegsScoreSource,aflScoreHistory,ladder,finals,gfHistorySummary,gfPlayerHistory,honours,legacyRulebook,teamIdentityHistory,delistingHistory,tradeHistoryAll,legacyDraftHistory,weeklyPlayerHistory,workbookMap,transactions,legacyTransactionSource,draftHistory,draftSourceLog,draftOrderHistory,draftTiming,pickOwnership,playerMaster,seasonSettings,proposals,draftPools,draftPoolPlayers,auditLog,systemState,recoverySnapshot};
  }
  async function writeArchiveWorkbook(snapshot,filename){
    await ensureLegacyArchiveLoaded();
    const writer=await ensureLocalExcelWriter(),rows=backupSheetRows(snapshot),sheets=[];
    const add=(name,data,widths=[])=>sheets.push({name,data:data?.length?data:[{Info:'No records'}],widths});
    add('Archive Guide',rows.guide,[26,88]);add('League Summary',rows.summary,[24,22,22,16,16,20,34,18,28,28]);add('Rules',rows.rules,[24,30,88]);add('Teams',rows.teams);add('Team Lists',rows.teamLists);add('Roster History',rows.rosterHistory);add('Fixtures',rows.fixtures);add('Round Schedule',rows.roundSchedule);add('Round Results',rows.roundResults);add('Legacy Round Totals',rows.legacyRoundTotals);add('Player Scores',rows.playerScores);add('PEGS Score Source',rows.pegsScoreSource);add('AFL Score History',rows.aflScoreHistory);add('Ladder',rows.ladder);add('Finals',rows.finals);add('GF History Summary',rows.gfHistorySummary);add('GF Player History',rows.gfPlayerHistory);add('Honours',rows.honours);add('Legacy Rulebook',rows.legacyRulebook,[34,14,100,12]);add('Team Identity History',rows.teamIdentityHistory,[16,34,20,55,40,12]);add('Delisting History',rows.delistingHistory);add('Trade History',rows.tradeHistoryAll);add('Legacy Draft History',rows.legacyDraftHistory);add('Weekly Player History',rows.weeklyPlayerHistory);add('Workbook Map',rows.workbookMap,[34,12,12,28,48]);add('Transactions',rows.transactions);add('Legacy Transaction Source',rows.legacyTransactionSource);add('Draft History',rows.draftHistory);add('Draft Source Log',rows.draftSourceLog);add('Draft Order History',rows.draftOrderHistory);add('Draft Timing',rows.draftTiming);add('Draft Pick Ownership',rows.pickOwnership);add('Player Master',rows.playerMaster);add('Season Settings',rows.seasonSettings);add('Proposals',rows.proposals);add('Draft Pools',rows.draftPools);add('Draft Pool Players',rows.draftPoolPlayers);add('Audit Log',rows.auditLog);add('System State',rows.systemState,[26,120]);add('Recovery Snapshot',rows.recoverySnapshot,[10,120]);
    const blob=await writer.buildWorkbook(sheets);downloadBlob(filename,blob);
  }
  async function exportBackupExcel(id){const rec=await getBackupSnapshot(id);await writeArchiveWorkbook(rec.snapshot,`PEGS-League-Archive-${rec.season||currentSeason()}-R${rec.round||0}-${id}.xlsx`);}
  async function exportCurrentLeagueExcel(){
    if(backendConfigured()&&commissionerLoggedIn())await syncCompletedSeasonRecoveryState();
    const snapshot=currentLocalRecoverySnapshot();await writeArchiveWorkbook(snapshot,`PEGS-League-Archive-${currentSeason()}-${new Date().toISOString().slice(0,10)}.xlsx`);return null;
  }
  const CYCLE_LABELS={PRESEASON_LIST_PENDING:'Waiting for the SuperCoach list',PRESEASON_WINDOW_OPEN:'Pre-Season window open',PRESEASON_DRAFT:'Pre-Season Draft',ROOKIE_DRAFT:'Rookie Draft',ROSTERS_LOCKED:'Lists locked (season)',MIDSEASON_LIST_PENDING:'Waiting for the mid-season SuperCoach list',MIDSEASON_WINDOW_OPEN:'Mid-season window open',MIDSEASON_DRAFT:'Mid-Season Draft',POST_MIDSEASON_LOCKED:'Lists locked (after mid-season)',FINALS:'Finals'};
  const SETTING_LABELS={season_setup:'Season setup',proposal_windows:'Roster windows',draft_state:'Draft',player_master:'SuperCoach player list',scoring_snapshots:'Scoring snapshots',figurehead_overrides:'Figurehead choices',transaction_reversals:'Undone moves',opening_bank:'Opening Round banking'};
  function restoreDiffHtml(d,when){
    const season=x=>{if(!x||x.season==null)return 'no season set up';const s=Number(x.season),done=Number(x.completedThroughRound||0);return x.active?`${s} season under way${done?` (${done} round${done===1?'':'s'} finalised)`:''}`:String(x.status||'').toUpperCase()==='COMPLETE'?`${s} season closed`:`${s} season being set up`;};
    const list=x=>x?`${x.season} ${x.phase} list${x.confirmed?' (confirmed)':' (not yet confirmed)'}`:'none';
    const draft=x=>x?.type?`${x.season||''} ${x.type}${x.active?' (in progress)':' (finished)'}`.trim():'none';
    const cyc=x=>x?.phase?`${CYCLE_LABELS[x.phase]||x.phase}${x.season?` · ${x.season}`:''}`:'not set';
    const row=(label,now,then,note='')=>now===then?'':`<tr><th scope="row">${esc(label)}</th><td>${esc(now)}</td><td>${esc(then)}${note?`<small>${esc(note)}</small>`:''}</td></tr>`;
    const rounds=r=>(r||[]).map(x=>`${x.season} R${x.round}`).join(', ');
    const rowsHtml=[
      row('Season',season(d.seasonNow),season(d.seasonThen)),
      row('AFL fixture',d.seasonNow?.fixtureVerified?'Confirmed':'Not confirmed',d.seasonThen?.fixtureVerified?'Confirmed':'Not confirmed',!d.seasonThen?.fixtureVerified&&d.seasonNow?.fixtureVerified?'You’d retrieve and confirm it again.':''),
      row('Roster window',cyc(d.cycleNow),cyc(d.cycleThen)),
      row('SuperCoach player list',list(d.listNow),list(d.listThen),d.listNow&&!d.listThen?'You’d capture it again.':''),
      row('Draft',draft(d.draftNow),draft(d.draftThen))
    ].join('');
    const moves=Number(d.movesAfter||0),more=moves-(d.movesAfterList||[]).length;
    const undone=[
      moves?`<li class="remove"><strong>${moves} move${moves===1?'':'s'}</strong> made since then ${moves===1?'is':'are'} undone${(d.movesAfterList||[]).length?`:<ul>${d.movesAfterList.map(m=>`<li>${esc(m.detail||m.type)}${m.at?` <small>(${esc(fmtDate(m.at))})</small>`:''}</li>`).join('')}${more>0?`<li>…and ${more} more</li>`:''}</ul>`:''}</li>`:'',
      (d.roundsAfter||[]).length?`<li class="remove"><strong>Round results</strong> finalised since then are undone: ${esc(rounds(d.roundsAfter))}</li>`:'',
      Number(d.requestsAfter||0)?`<li class="remove"><strong>${d.requestsAfter} coach request${d.requestsAfter===1?'':'s'}</strong> made since then ${d.requestsAfter===1?'is':'are'} removed</li>`:'',
      (d.poolsRemoved||[]).length?`<li class="remove"><strong>${d.poolsRemoved.length} draft pool${d.poolsRemoved.length===1?'':'s'}</strong> built since then ${d.poolsRemoved.length===1?'is':'are'} removed (${esc(d.poolsRemoved.map(p=>`${p.season} ${p.phase}`).join(', '))})</li>`:'',
      Number(d.movesBack||0)?`<li class="add"><strong>${d.movesBack} move${d.movesBack===1?'':'s'}</strong> undone since then come back</li>`:'',
      (d.roundsBack||[]).length?`<li class="add"><strong>Round results</strong> come back: ${esc(rounds(d.roundsBack))}</li>`:'',
      Number(d.requestsBack||0)?`<li class="add"><strong>${d.requestsBack} request${d.requestsBack===1?'':'s'}</strong> come back</li>`:''
    ].filter(Boolean).join('');
    const other=(d.settingsChanged||[]).filter(k=>!['season_setup','proposal_windows','draft_state','player_master'].includes(k)).map(k=>SETTING_LABELS[k]||k);
    const nothing=!rowsHtml&&!undone&&!other.length;
    return `${nothing?`<p>Nothing has changed since <strong>${esc(when)}</strong>; restoring would leave the league as it is.</p>`:`<p>The league goes back to <strong>${esc(when)}</strong>.</p>`}
      ${rowsHtml?`<table class="restore-diff"><thead><tr><th scope="col"></th><th scope="col">Now</th><th scope="col">After the restore</th></tr></thead><tbody>${rowsHtml}</tbody></table>`:''}
      ${undone?`<ul class="diff-list">${undone}</ul>`:''}
      ${other.length?`<p class="settings-help">Also returns to how it was: ${esc(other.join(', '))}.</p>`:''}
      <p class="settings-help"><strong>Kept as they are:</strong> team logins, notifications already sent, the activity log, published league files${d.averagesKept?', and saved SuperCoach season averages':''}.${Number(d.schemaVersion)<15?' This restore point was made before v15; PEGS converts it as it restores.':''}</p>`;
  }
  async function restoreServerBackup(id){
    if(!commissionerLoggedIn())throw new Error('Commissioner login required.');
    const rec=backupCache.find(x=>String(x.id)===String(id)),when=rec?.created_at?fmtDate(rec.created_at):`#${id}`,label=rec?.label||'this restore point';
    let safety=null;
    const done=await reviewFlow({
      title:`Restore ${label}`,
      intro:`Puts the whole league back exactly as it was at ${when}: lists, history, results, draft and settings. Team passwords are not affected.`,
      checks:async()=>[{ok:Boolean(await getBackupSnapshot(id).then(()=>true).catch(()=>false)),label:'The restore point can be read'},{ok:!pendingSaves.size,label:'No unsaved changes on this screen',detail:pendingSaves.size?'Wait for “Saved” first.':''}],
      preview:async()=>restoreDiffHtml(await commissionerRpc('pegs_backup_diff',{p_backup_id:Number(id)}),when),
      confirmLabel:'Restore',
      confirmNote:'A safety copy of the current league is saved first. You can undo the restore straight afterwards.',
      run:async()=>{
        safety=await commissionerRpc('pegs_restore_backup',{p_backup_id:Number(id)});
        clearLeagueCache();await syncFromServer({force:true});await syncBackups();
        return {message:'League restored.',undo:safety?{kind:'restore',run:async()=>{await commissionerRpc('pegs_restore_backup',{p_backup_id:Number(safety)});clearLeagueCache();}}:null};
      }
    });
    render();renderCommissionerControls();return done;
  }
  async function syncAudit(){if(!commissionerLoggedIn())return [];try{auditCache=await commissionerFetch('/rest/v1/pegs_audit_log?select=*&order=created_at.desc&limit=100')||[];}catch(e){auditCache=[];}return auditCache;}

  function validPegsPosition(value){return Object.prototype.hasOwnProperty.call(D.rules.positionMax,String(value||'').trim().toUpperCase());}
  function positionChoices(value){return [...new Set(String(value||'').toUpperCase().split('/').map(x=>x.trim()).filter(validPegsPosition))];}
  function fieldPositionCounts(fieldRows){
    const posn=['DEF','MID','FWD','RUC'],caps=posn.map(p=>Number(D.rules.positionMax?.[p]||0)),base=[0,0,0,0],duals=[],rest=[];
    for(const r of fieldRows){const opts=positionChoices(r.position);if(opts.length===1)base[posn.indexOf(opts[0])]++;else if(opts.length>1)(duals.length<6?duals:rest).push(opts);}
    let combos=1;for(const d of duals)combos*=d.length;
    let best=null,bestOv=null;
    for(let c=0;c<combos;c++){const cnt=base.slice();let k=c;for(const d of duals){const j=k%d.length;k=Math.floor(k/d.length);cnt[posn.indexOf(d[j])]++;}
      const ov=cnt.reduce((s,v,i)=>s+Math.max(0,v-caps[i]),0);if(bestOv===null||ov<bestOv){bestOv=ov;best=cnt;}if(bestOv===0)break;}
    for(const d of rest){let room=null,pick=null;for(const p of d){const i=posn.indexOf(p);if(room===null||caps[i]-best[i]>room){room=caps[i]-best[i];pick=i;}}best[pick]++;}
    return Object.fromEntries(posn.map((p,i)=>[p,best[i]]));
  }
  function rosterSummary(rows){
    const main=Math.round(rows.filter(x=>String(x.contract).toLowerCase()==='main').reduce((s,x)=>s+Number(x.salary||0),0));
    const field=Math.round(rows.filter(x=>String(x.status).toLowerCase()==='field').reduce((s,x)=>s+Number(x.salary||0),0));
    const rookie=Math.round(rows.filter(x=>String(x.contract).toLowerCase()==='rookie').reduce((s,x)=>s+Number(x.salary||0),0));
    const fieldRows=rows.filter(x=>String(x.status).toLowerCase()==='field');
    const counts={main:rows.filter(x=>String(x.contract).toLowerCase()==='main').length,rookie:rows.filter(x=>String(x.contract).toLowerCase()==='rookie').length,field:fieldRows.length,interchange:rows.filter(x=>String(x.status).toLowerCase()==='interchange').length,invalidFieldPositions:fieldRows.filter(x=>!positionChoices(x.position).length).length};
    Object.assign(counts,fieldPositionCounts(fieldRows));
    counts.mainPositions={};for(const pos of Object.keys(D.rules.positionMax)) counts.mainPositions[pos]=rows.filter(x=>String(x.contract).toLowerCase()==='main'&&String(x.position||'').toUpperCase()===pos).length;
    return {caps:{main,field,rookie},counts};
  }
  function rosterIsLegal(rows){const x=rosterSummary(rows);return x.caps.main<=D.rules.mainContractCap&&x.caps.field<=D.rules.fieldCap&&x.caps.rookie<=D.rules.rookieContractCap&&x.counts.main<=28&&x.counts.rookie<=3&&x.counts.field<=D.rules.maxFieldPlayers&&x.counts.invalidFieldPositions===0&&(x.counts.interchange||0)<=3&&Object.entries(D.rules.positionMax).every(([p,m])=>(x.counts.mainPositions?.[p]||0)<=m)&&Object.entries(D.rules.positionMax).every(([p,m])=>(x.counts[p]||0)<=m);}
  function applyLegacyTransactionInverse(out,meta){
    const inv=meta?.inverse||{};
    if(inv.kind==='REMOVE_PLAYER'){
      out[inv.team]=(out[inv.team]||[]).filter(p=>canonicalPlayerName(p.player)!==canonicalPlayerName(inv.player));
    }else if(inv.kind==='RESTORE_PLAYER'&&inv.record){
      const rows=out[inv.team]||(out[inv.team]=[]),exists=Object.values(out).flat().some(p=>canonicalPlayerName(p.player)===canonicalPlayerName(inv.record.player));
      if(!exists)rows.push({...inv.record});
    }else if(inv.kind==='UNDO_SWAP'){
      const rows=out[inv.team]||[],pin=rows.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(inv.playerIn)),pout=rows.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(inv.playerOut));
      if(pin)pin.status='Interchange';if(pout)pout.status='Field';
    }else if(inv.kind==='UNDO_ELEVATION'){
      const rows=out[inv.team]||[],rec=rows.find(p=>canonicalPlayerName(p.player)===canonicalPlayerName(inv.player));if(rec){rec.contract=inv.contract||'Rookie';rec.salary=Number(inv.salary||rec.salary||0);if(inv.contractEnd)rec.contractEnd=Number(inv.contractEnd);if(inv.position)rec.position=inv.position;if(inv.status)rec.status=inv.status;if(inv.club&&!rec.club)rec.club=inv.club;}
    }else if(inv.kind==='UNDO_TRADE'){
      for(const move of inv.moves||[]){const from=out[move.from]||[],idx=from.findIndex(p=>canonicalPlayerName(p.player)===canonicalPlayerName(move.player));if(idx>=0){const [rec]=from.splice(idx,1);(out[move.to]||(out[move.to]=[])).push(rec);}}
    }
  }
  function applyRosterAction(out,a){
    if(!a)return out;
    if(a.type==='Trade'){
      for(const move of a.moves||[]){const from=out[move.from]||[];const idx=from.findIndex(p=>p.player===move.player);if(idx>=0){const [rec]=from.splice(idx,1);(out[move.to]||(out[move.to]=[])).push(rec);}}
      for(const [teamKey,names] of Object.entries(a.conditionalDelists||{})){const remove=new Set((names||[]).filter(Boolean));if(remove.size)out[teamKey]=(out[teamKey]||[]).filter(p=>!remove.has(p.player));}
    } else if(a.type==='Rookie swap'){
      applySwapLegs(out[a.team]||[],a);
    } else if(a.type==='List reset' && a.team){
      const rows=out[a.team]||[],toField=new Set(a.toField||[]),toInterchange=new Set(a.toInterchange||[]);for(const rec of rows){if(toField.has(rec.player))rec.status='Field';else if(toInterchange.has(rec.player))rec.status='Interchange';}
    } else if(a.type==='Rookie elevation' && a.team && a.player){
      const rows=out[a.team]||[];const rec=rows.find(p=>p.player===a.player);if(rec){rec.contract='Main';rec.salary=Number(a.newSalary||rec.salary||0);rec.position=String(a.newPosition||rec.position||'').toUpperCase();if(a.contractEnd)rec.contractEnd=Number(a.contractEnd);if(a.listStatus)rec.status=String(a.listStatus);}
    } else if(a.type==='Renewal' && a.team && a.player){
      const rows=out[a.team]||[];const rec=rows.find(p=>p.player===a.player);if(rec){rec.contract='Main';rec.salary=Number(a.newSalary||rec.salary||0);rec.position=String(a.newPosition||rec.position||'').toUpperCase();if(a.contractEnd)rec.contractEnd=Number(a.contractEnd);}
    } else if(a.type==='Drafted' && a.team && a.player){
      const rows=out[a.team]||(out[a.team]=[]); if(!rows.some(p=>p.player===a.player)) rows.push({player:a.player,contract:a.contract||'Main',salary:Number(a.salary||0),position:a.position||'',status:a.listStatus||'Field',contractEnd:a.contractEnd||Number(a.draftSeason||a.season||currentSeason())+2,club:a.club||''});
    } else if(a.type==='Delisted' && a.team){
      const names=new Set((a.players||[a.player]).filter(Boolean));
      if(names.size) out[a.team]=(out[a.team]||[]).filter(p=>!names.has(p.player));
    }
    return out;
  }
  function effectiveRosters(extraAction=null){
    const out={}; for(const [k,rows] of Object.entries(D.rosters)) out[k]=rows.map(x=>({...x}));
    const reversed=getTransactionReversals();Object.keys(reversed).filter(k=>LEGACY_TRANSACTION_META[k]).map(k=>LEGACY_TRANSACTION_META[k]).sort((a,b)=>String(b.timestamp||'').localeCompare(String(a.timestamp||''))).forEach(meta=>applyLegacyTransactionInverse(out,meta));
    const extras=Array.isArray(extraAction)?extraAction:(extraAction?[extraAction]:[]);
    const actions=[...chronologicalActions(),...extras].filter(x=>x.status==='CONFIRMED');
    for(const a of actions)applyRosterAction(out,JSON.parse(JSON.stringify(a)));
    return out;
  }
  function effectiveTeam(key){const base=team(key);const rows=effectiveRosters()[base.key]||[];const sum=rosterSummary(rows);return {...base,...sum};}

  function overrideId(round, teamKey, player) {
    return `${round}|${teamKey}|${player}`;
  }

  function scoreOverride(round, teamKey, player) {
    const all = getOverrides();
    const id = overrideId(round, teamKey, player);
    return Object.prototype.hasOwnProperty.call(all, id) ? Number(all[id]) : undefined;
  }

  function scoreCountForRoundRecord(rec){
    const playing=Number(rec?.aflTeamsPlaying||D.meta.topPlayersDefault||18);
    // Opening Round banking only existed for the 2026 competition. From 2027,
    // the score count is exactly the number of AFL clubs playing that round.
    if(!openingRoundBankingAllowed(currentSeason()))return Math.min(18,Math.max(0,playing));
    const banked=[...new Set((rec?.bankClubs||[]).map(normalizeAflCode).filter(Boolean))].length;
    return Math.min(18,Math.max(0,playing)+banked);
  }
  function topPlayersForRound(round) {
    return scoreCountForRoundRecord(effectiveRoundRecord(round));
  }
  function futureScoringRound(round){
    const setup=activeSeasonSetup();
    return Boolean(setup)&&!roundFinalized(round)&&Number(round)>Number(setup.currentRound||effectiveCurrentRound()||1);
  }
  function roundContext(round){
    const rec=effectiveRoundRecord(round),banks=rec.bankClubs||[],byes=rec.byeClubs||[],count=topPlayersForRound(round);
    if(banks.length) return `${rec.aflTeamsPlaying} AFL clubs play and ${banks.length} Opening Round club${banks.length===1?' is':'s are'} banked, so the top ${count} PEGS Field scores count.`;
    if(byes.length) return `${rec.aflTeamsPlaying} AFL clubs play. Byes: ${byes.join(', ')}. The top ${count} PEGS Field scores count.`;
    return `All ${rec.aflTeamsPlaying} AFL clubs are playing, so the top ${count} PEGS Field scores count.`;
  }

  function teamRoundPlayers(round, teamKey) {
    const finalized=roundFinalized(round);
    if(finalized?.players?.[teamKey]) return finalized.players[teamKey].map(p=>({...p,scoreSource:p.scoreSource||'Finalised round'}));
    const usingNewSeason=Boolean(activeSeasonSetup()&&currentSeason()!==Number(D.meta.season));
    const legacy=(D.roundScores[String(round)]?.[teamKey]||[]).filter(p=>p.status==='Field');
    const hasScoringChanges=scoringActionsForRound(round).some(a=>scoringActionTouchesTeam(a,teamKey));
    const future=futureScoringRound(round);
    // Future PEGS rounds are roster previews only. The workbook contains later-
    // round historical scores, but those must never leak into a round that has
    // not opened yet. We still use the locked trade-aware roster so approved
    // moves are visible before the round starts, while actual scores stay at 0.
    if(future){
      return (scoringRostersForRound(round)[teamKey]||[]).filter(p=>p.status==='Field').map(p=>({
        ...p,
        player:p.player,position:p.position,status:'Field',score:0,projected:Number(baselineProjection(p.player,0)),club:p.club||'',scoreSource:'Future round roster preview'
      }));
    }
    // Imported workbook rounds remain the source of truth until a roster action
    // applies to that scoring period. Once a trade/swap/delist/elevation applies,
    // membership comes from the locked scoring roster instead of the old workbook
    // team list. Historical scores are then re-attached by player name so a traded
    // player's Round score follows the player to the receiving franchise.
    if(!usingNewSeason&&legacy.length&&!hasScoringChanges)return legacy;
    return (scoringRostersForRound(round)[teamKey]||[]).filter(p=>p.status==='Field').map(p=>{
      const historical=!usingNewSeason?legacyRoundPlayer(round,p.player):null;
      return {
        ...p,
        player:p.player,position:p.position,status:'Field',score:Number(historical?.score||0),projected:Number(historical?.projected??baselineProjection(p.player,0)),club:p.club||historical?.club||'',
        scoreSource:historical?'Workbook result · roster adjusted':(scoringSnapshotForRound(round)?`${scoringSnapshotForRound(round).stage} scoring lock`:'Season roster')
      };
    });
  }
  function normalizeAvailabilityStatus(value){
    const raw=String(value||'TBC').trim().toUpperCase();
    const compact=raw.replace(/[\s_-]+/g,'');
    if(compact==='PLAYINGNEXTROUND'||compact==='SELECTED'||compact==='PLAYING')return 'SELECTED';
    if(compact==='NOTPLAYINGNEXTROUND'||compact==='NOTSELECTED'||compact==='OUT')return 'OUT';
    if(compact==='EMERGENCY'||compact==='EMERGENCYNEXTROUND')return 'EMERGENCY';
    if(compact==='INJURED'||compact==='INJURY'||compact.includes('INJUR'))return 'INJURED';
    if(compact==='BYE')return 'BYE';
    if(compact==='BANKED')return 'BANKED';
    if(compact==='OVERRIDE')return 'OVERRIDE';
    if(compact==='FT')return 'FT';
    if(compact==='LIVE')return 'LIVE';
    if(compact==='MISSING')return 'MISSING';
    return raw||'TBC';
  }
  function unavailableForProjection(status){
    return ['OUT','NOT_SELECTED','NOTPLAYINGNEXTROUND','EMERGENCY','INJURED','BYE'].includes(normalizeAvailabilityStatus(status));
  }
  function mergeProviderTeamRecord(matchRec={},teamRec={}){
    return {...matchRec,...teamRec,
      status:normalizeAvailabilityStatus(teamRec.status||matchRec.status||'TBC'),
      actual:matchRec.actual===null||matchRec.actual===undefined?(teamRec.actual??null):matchRec.actual,
      gameStatus:String(matchRec.gameStatus||teamRec.gameStatus||'PRE').toUpperCase(),
      source:matchRec.source||teamRec.source||'Supercoach.live'
    };
  }
  function liveFeedCompleteForRound(round){
    const feed=getLiveFeed(),same=Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round),expected=Number(feed.expectedGameCount||0),matched=Number(feed.matchedGameCount||feed.games?.length||0),completed=Number(feed.completedGameCount||0);
    return Boolean(same&&expected>0&&matched>=expected&&completed>=expected);
  }
  function availabilityInfo(p,round,teamKey){
    const over=scoreOverride(round,teamKey,p.player); if(over!==undefined)return {status:'OVERRIDE',gameStatus:'FT',source:'Commissioner score correction',projection:Number(over),actual:Number(over)};
    const finalized=roundFinalized(round); if(finalized)return {status:'FT',gameStatus:'FT',source:'Finalised',projection:Number(p.score||0),actual:Number(p.score||0)};
    if(futureScoringRound(round))return {status:'TBC',gameStatus:'PRE',source:'Future round - scoring locked',projection:Number(p.projected||baselineProjection(p.player,0)),actual:null};
    if(p.scoreSource==='Workbook result · roster adjusted')return {status:'FT',gameStatus:'FT',source:p.scoreSource,projection:Number(p.projected||p.score||0),actual:Number(p.score||0)};
    // Once the bundled season is complete, its workbook scores are historical records
    // and must remain visible to authenticated team users. Team login is now mandatory,
    // so gating this branch on !teamLoggedIn() incorrectly hid archived 2026 scores.
    if(!activeSeasonSetup() && currentSeason()===Number(D.meta.season) && D.roundScores[String(round)]?.[teamKey]) return {status:'FT',gameStatus:'FT',source:p.scoreSource||'Workbook result',projection:Number(p.projected||p.score||0),actual:Number(p.score||0)};
    if(openingRoundBankingAllowed(currentSeason())&&p.scoreSource==='Opening Round banked')return {status:'BANKED',gameStatus:'FT',source:'OR bank',projection:Number(p.score||0),actual:Number(p.score||0)};
    const roundRec=effectiveRoundRecord(round),clubCode=normalizeAflCode(p.club),bankApplies=openingRoundBankingAllowed(currentSeason())&&(roundRec.bankClubs||[]).includes(clubCode),onBye=(roundRec.byeClubs||[]).includes(clubCode);
    if(bankApplies){const bank=getOpeningBank()?.[String(currentSeason())]?.players?.[canonicalPlayerName(p.player)];if(bank&&bank.actual!==null&&bank.actual!==undefined)return {status:'BANKED',gameStatus:'FT',source:'Opening Round bank',projection:Number(bank.actual||0),actual:Number(bank.actual||0)};return {status:'BYE',gameStatus:'PRE',source:'AFL bye - no Opening Round score',projection:0,actual:null};}
    if(onBye)return {status:'BYE',gameStatus:'PRE',source:'AFL bye',projection:0,actual:null};
    const feed=getLiveFeed(),liveRound=Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round),feedComplete=liveFeedCompleteForRound(round),rec=liveRound?feedRecordFor(p.player,p.club,feed):null;
    const statusOverride=selectionOverride(round,teamKey,p.player);
    if(statusOverride==='OUT')return {status:'OUT',gameStatus:feedComplete?'FT':'PRE',source:'Commissioner: did not play',projection:0,actual:feedComplete?0:null};
    // v15: a rostered player whose club has played but who can't be found under
    // any known spelling is a "score missing" (usually a name mismatch), not a silent 0.
    const clubGame=liveRound&&!rec?clubPlayedInFeed(p.club,feed):null,clubDone=Boolean(clubGame&&(clubGame.status==='FT'||feedComplete));
    if(statusOverride==='SELECTED'){
      if(!rec&&clubDone)return {status:'MISSING',gameStatus:'FT',source:'Score missing – check the name on the Players page',projection:0,actual:null,updatedAt:feed.updatedAt};
      if(feedComplete&&!rec)return {status:'OUT',gameStatus:'FT',source:'Complete round feed - did not play',projection:0,actual:0,updatedAt:feed.updatedAt};
      return {status:'SELECTED',gameStatus:String(rec?.gameStatus||'PRE').toUpperCase(),source:'Commissioner selection override',projection:Number(rec?.projection??p.projected??baselineProjection(p.player,0)),actual:rec?.actual===null||rec?.actual===undefined?null:Number(rec.actual),updatedAt:rec?.updatedAt||feed.updatedAt};
    }
    if(!rec){
      if(clubDone)return {status:'MISSING',gameStatus:'FT',source:'Score missing – check the name on the Players page',projection:0,actual:null,updatedAt:feed.updatedAt};
      if(feedComplete)return {status:'OUT',gameStatus:'FT',source:'Complete round feed - did not play',projection:0,actual:0,updatedAt:feed.updatedAt};
      return {status:'TBC',gameStatus:'PRE',source:'Projection',projection:Number(p.projected||baselineProjection(p.player,0)),actual:null};
    }
    const providerStatus=normalizeAvailabilityStatus(rec.status||'TBC');
    const providerProjection=unavailableForProjection(providerStatus)?0:Number(rec.projection??p.projected??baselineProjection(p.player,0));
    return {status:providerStatus,gameStatus:String(rec.gameStatus||'PRE').toUpperCase(),source:rec.source||feed.source||'Live feed',projection:providerProjection,actual:rec.actual===null||rec.actual===undefined?null:Number(rec.actual),updatedAt:rec.updatedAt||feed.updatedAt};
  }
  function calcTeamRound(round, teamKey) {
    const topN=topPlayersForRound(round);
    const players=teamRoundPlayers(round,teamKey).map(p=>{
      const info=availabilityInfo(p,round,teamKey); let score=0,played=false,liveValue=Number(info.projection||0),status=info.status;
      if(info.status==='MISSING'){
        score=0; played=false; liveValue=0; status='MISSING';
      } else if(info.status==='BANKED'||info.status==='OVERRIDE'||info.gameStatus==='FT'){
        score=Number(info.actual??p.score??0); played=score>0||info.status==='BANKED'||info.status==='OVERRIDE'; liveValue=score;
      } else if(info.gameStatus==='LIVE'&&Number(info.actual||0)>0){
        // A positive live score is proof the player has taken the field, even if a
        // stale team-list marker still says emergency/out.
        score=Number(info.actual||0); played=true; liveValue=Math.max(score,Number(info.projection||0)); status='LIVE';
      } else if(unavailableForProjection(info.status)){
        score=0; played=false; liveValue=0;
      } else if(info.gameStatus==='LIVE'){
        score=Number(info.actual||0); played=score>0; liveValue=Math.max(score,Number(info.projection||0));
      } else if(Number(p.score||0)>0 && currentSeason()===Number(D.meta.season) && !activeSeasonSetup()){
        // Bundled scores are authoritative history once the season is archived/completed.
        // Authenticated team users must see the same historical record as public/admin views.
        score=Number(p.score||0); played=true; liveValue=score; status='FT';
      }
      return {...p,score,played,liveValue,availability:status,gameStatus:info.gameStatus,feedSource:info.source,feedProjection:Number(info.projection||0)};
    });
    const actualRank=[...players].sort((a,b)=>b.score-a.score||b.liveValue-a.liveValue),actualCounted=new Set(actualRank.slice(0,topN).map(p=>p.player));
    const liveRank=[...players].sort((a,b)=>b.liveValue-a.liveValue||b.score-a.score),liveCounted=new Set(liveRank.slice(0,topN).map(p=>p.player));
    let actual=actualRank.slice(0,topN).reduce((s,p)=>s+p.score,0);const projected=liveRank.slice(0,topN).reduce((s,p)=>s+p.liveValue,0);
    // For the completed bundled season, the official archived team total is authoritative.
    // The late Round 23 workbook player snapshot has a handful of small source differences
    // versus the confirmed final team totals. Use the confirmed total unless a Commissioner
    // has deliberately corrected an individual score for this exact team/round.
    const archivedTotals=D.roundTotals?.[String(round)]||D.roundTotals?.[round];
    const teamOverridePrefix=`${round}|${teamKey}|`,hasTeamRoundOverride=Object.keys(getOverrides()).some(id=>String(id).startsWith(teamOverridePrefix));
    if(!activeSeasonSetup()&&currentSeason()===Number(D.meta.season)&&Boolean(D.meta.seasonComplete)&&archivedTotals&&Object.prototype.hasOwnProperty.call(archivedTotals,teamKey)&&!hasTeamRoundOverride){actual=Number(archivedTotals[teamKey]||0);}
    const preRoundProjection=[...players].map(p=>({...p,effectiveFeedProjection:unavailableForProjection(p.availability)?0:p.feedProjection})).sort((a,b)=>b.effectiveFeedProjection-a.effectiveFeedProjection).slice(0,topN).reduce((s,p)=>s+p.effectiveFeedProjection,0);
    return {players,actual:Math.round(actual),projected:Math.round(projected),preRoundProjection:Math.round(preRoundProjection),actualCounted,liveCounted,topN};
  }

  function winProbability(homeProjected, awayProjected) {
    const diff = Number(homeProjected) - Number(awayProjected);
    const p = 1 / (1 + Math.exp(-diff / 115));
    return Math.max(5, Math.min(95, Math.round(p * 100)));
  }

  function highestRoundScore() {
    let best = { score: 0, team: '', round: 0 };
    Object.entries(D.roundTotals).forEach(([round, totals]) => {
      Object.entries(totals).forEach(([teamKey, score]) => {
        if (Number(score) > best.score) best = { score: Number(score), team: teamKey, round: Number(round) };
      });
    });
    return best;
  }

  function latestFinal() {
    const finals=effectiveFinals(); return finals[finals.length - 1] || null;
  }

  function pageHeader(eyebrow, title, sub, extra = '') {
    return `<div class="page-head"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${extra}</div>`;
  }

  function capMeter(label, value, cap) {
    const used = Number(value || 0), limit = Number(cap || 1);
    const rawPct = Math.max(0, used / limit * 100);
    const pct = Math.min(100, rawPct);
    const legal = used <= limit;
    const meter = legal ? '#59ca65' : '#e32636';
    return `<div class="cap-row ${legal?'cap-legal':'cap-illegal'}"><div class="cap-label"><span>${esc(label)}</span><strong>${compactMoney(value)} / ${compactMoney(cap)}</strong></div><div class="meter" role="meter" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${Math.round(limit)}" aria-valuenow="${Math.round(used)}" aria-valuetext="${esc(compactMoney(value))} of ${esc(compactMoney(cap))} (${rawPct.toFixed(0)}%) · ${legal?'within the cap':'over the cap'}"><span style="--pct:${pct.toFixed(1)}%;--meter:${meter}"></span></div></div>`;
  }

  function routeTo(route) {
    clearInteractionDraft();
    const next=route.startsWith('#')?route:'#'+route;
    if(location.hash!==next) location.hash=next;
    render();
  }

  function currentRoute() {
    const raw = (location.hash || '#home').slice(1);
    const path = raw.split('?')[0];
    const [page, ...parts] = path.split('/');
    return { page: page || 'home', parts };
  }

  function setNavState(page) {
    const base = page === 'team' ? 'teams' : page;
    document.querySelectorAll('[data-route]').forEach(btn => {
      const active = btn.dataset.route === base;
      if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
  }

  function toast(message) {
    if(captureCtx){captureCtx.toasts.push(message);return;}
    placeOverlays();
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function projectedLadderForRound(round){
    const base=effectiveLadder().map(r=>({...r})),setup=activeSeasonSetup(),regular=Number(setup?.pegsRegularRounds||20);
    if(Number(round)>regular||roundFinalized(round))return base;
    const byTeam=Object.fromEntries(base.map(r=>[r.team,r]));
    const fixtures=effectiveFixtures().filter(f=>Number(f.round)===Number(round)&&Number(f.round)<=regular&&f.away&&!f.finalType);
    for(const f of fixtures){
      const h=byTeam[f.home],a=byTeam[f.away]; if(!h||!a)continue;
      const hc=calcTeamRound(round,f.home),ac=calcTeamRound(round,f.away),hs=Number(hc.projected||0),as=Number(ac.projected||0);
      h.played++;a.played++;h.pf+=hs;h.pa+=as;a.pf+=as;a.pa+=hs;
      if(hs>as){h.wins++;a.losses++;h.points+=4;}else if(as>hs){a.wins++;h.losses++;a.points+=4;}else{h.draws++;a.draws++;h.points+=2;a.points+=2;}
    }
    const rows=Object.values(byTeam);rows.forEach(r=>r.percentage=r.pa?100*r.pf/r.pa:(r.pf?999:0));rows.sort((a,b)=>b.points-a.points||b.percentage-a.percentage||b.pf-a.pf);rows.forEach((r,i)=>r.position=i+1);return rows;
  }
  function liveFreshnessChip(round){
    const feed=getLiveFeed(),same=Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round);
    if(!activeSeasonSetup()||roundFinalized(round)||!same||!feed.updatedAt)return '';
    const age=(Date.now()-Date.parse(feed.updatedAt))/1000,live=Object.values(feed.players||{}).some(p=>String(p.gameStatus||'').toUpperCase()==='LIVE'),stale=live&&age>600;
    return `<span class="freshness-chip ${stale?'is-stale':''}" data-updated-at="${esc(feed.updatedAt)}" title="Live scores last refreshed ${esc(fmtDate(feed.updatedAt))}"><span class="freshness-dot" aria-hidden="true"></span><span class="freshness-text">${stale?'May be out of date · ':''}Updated ${esc(relTime(feed.updatedAt))}</span></span>`;
  }
  function liveRoundBadge(round){
    const feed=getLiveFeed(),same=Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round),expected=Number(feed.expectedGameCount||0),done=Number(feed.completedGameCount||0);
    if(roundFinalized(round))return {label:'FINAL',tone:'green'};
    if(liveFeedCompleteForRound(round))return {label:'FULL TIME DATA',tone:'green'};
    if(same&&Object.values(feed.players||{}).some(p=>String(p.gameStatus||'').toUpperCase()==='LIVE'))return {label:'LIVE',tone:'red'};
    if(same&&Object.keys(feed.players||{}).length)return {label:'PROJECTED',tone:'blue'};
    return {label:'PROJECTIONS',tone:'neutral'};
  }
  function renderConfiguredSeasonHome(){
    const round=effectiveCurrentRound(),fixtures=effectiveFixtures().filter(f=>Number(f.round)===round),badge=liveRoundBadge(round),ladder=projectedLadderForRound(round),regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),roundComplete=Boolean(roundFinalized(round)||liveFeedCompleteForRound(round)),ladderProjected=Number(round)<=regular&&!roundComplete;
    const fixtureCards=fixtures.map(f=>{
      const h=calcTeamRound(round,f.home),a=calcTeamRound(round,f.away),hp=winProbability(h.projected,a.projected),hSub=roundComplete?'Final':`Proj ${h.projected}`,aSub=roundComplete?'Final':`Proj ${a.projected}`,centre=roundComplete?'FINAL':`${hp}% · ${100-hp}%`;
      return `<button class="live-h2h-card" data-action="open-matchup" data-round="${round}" data-home="${f.home}" data-away="${f.away}"><div class="live-h2h-team">${teamIdentity(f.home,'sm')}<div class="live-h2h-score"><strong>${h.actual}</strong><span>${hSub}</span></div></div><div class="live-h2h-centre"><span class="vs-dot">VS</span><small>${centre}</small></div><div class="live-h2h-team away">${teamIdentity(f.away,'sm')}<div class="live-h2h-score"><strong>${a.actual}</strong><span>${aSub}</span></div></div></button>`;
    }).join('');
    const ladderRows=ladder.map(r=>`<button class="live-ladder-row ${r.position<=4?'top-four':''}" data-route="team/${r.team}"><b class="live-ladder-pos">${r.position}</b>${teamIdentity(r.team,'sm')}<span class="live-ladder-record">${r.wins}-${r.losses}${r.draws?`-${r.draws}`:''}</span><strong>${r.points}</strong><span class="live-ladder-pct">${Number(r.percentage||0).toFixed(1)}%</span></button>`).join('');
    main.innerHTML=`${teamNotificationBanner()}<section class="live-home"><header class="live-round-head"><div><span class="eyebrow">${currentSeason()} PEGS</span><h1>ROUND ${round}</h1>${roundLabel(round)!==`Round ${round}`?`<p>${esc(roundLabel(round))}</p>`:''}</div><span class="badge ${badge.tone}">${badge.label}</span>${liveFreshnessChip(round)}</header><div class="live-home-grid"><section class="card live-h2h-board"><div class="section-title"><div><span class="eyebrow">Live</span><h2>Head-to-head board</h2></div><span class="live-count-note">${topPlayersForRound(round)} scores count</span></div><div class="live-h2h-list">${fixtureCards||'<div class="empty">No PEGS matchups are configured for this round.</div>'}</div></section><aside class="card live-ladder"><div class="section-title"><div><span class="eyebrow">${ladderProjected?'Projected':'Live'}</span><h2>Live ladder</h2></div><button class="link-button" data-route="ladder">Full ladder</button></div><div class="live-ladder-head"><span>#</span><span>Team</span><span>W-L</span><span>Pts</span><span>%</span></div><div class="live-ladder-list">${ladderRows}</div>${Number(round)>regular?'<p class="live-ladder-note">Regular-season ladder locked for finals.</p>':ladderProjected?'<p class="live-ladder-note">Includes this round using current live projections.</p>':''}</aside></div></section>`;
  }

  function renderHome() {
    if(teamLoggedIn()){renderPersonalizedHome(loggedTeamKey());return;}
    if(activeSeasonSetup()){renderConfiguredSeasonHome();return;}
    const gf = latestFinal();
    const champ = gf?.winner || D.ladder[0]?.team;
    const runner = gf ? (gf.home === champ ? gf.away : gf.home) : null;
    const champScore = gf ? (gf.home === champ ? gf.homeScore : gf.awayScore) : 0;
    const runnerScore = gf ? (gf.home === runner ? gf.homeScore : gf.awayScore) : 0;
    const hp = highestRoundScore();
    const gfHomeProjection = gf ? calcTeamRound(gf.round, gf.home).preRoundProjection : 0;
    const gfAwayProjection = gf ? calcTeamRound(gf.round, gf.away).preRoundProjection : 0;

    const ladderRows = D.ladder.slice(0, 6).map(r => `
      <div class="mini-ladder-row">
        <b>${r.position}</b>
        ${teamIdentity(r.team, 'sm')}
        <span>${r.wins}-${r.losses}</span>
        <b>${r.points}</b>
      </div>`).join('');

    const finals = effectiveFinals().map(f => {
      const ht = team(f.home), at = team(f.away);
      return `<div class="final-card"><div class="final-team">${figurehead(f.home,'sm')}<div><strong>${esc(ht.owner)}</strong><div class="final-score">${f.homeScore ?? '-'}</div></div></div><div><div class="final-round">Round ${f.round}</div><div class="vs-dot" style="width:34px;height:34px;font-size:10px">VS</div></div><div class="final-team">${figurehead(f.away,'sm')}<div><strong>${esc(at.owner)}</strong><div class="final-score">${f.awayScore ?? '-'}</div></div></div></div>`;
    }).join('');

    const tx = transactionRecords().slice(0, 5).map(x=>transactionItem(x,false)).join('');

    main.innerHTML = `${teamNotificationBanner()}
      <section class="hero-grid" aria-labelledby="home-title">
        <article class="card hero-score">
          <span class="eyebrow kicker">${currentSeason()} Grand Final</span>
          <div class="hero-meta"><span class="badge green">Final</span><span class="badge neutral">Round ${gf?.round || effectiveCurrentRound()}</span></div>
          <h1 id="home-title">${esc(team(champ).name)} are PEGS premiers</h1>
          <div class="matchup-hero">
            <div class="team-score">${teamIdentity(champ,'lg')}<div class="score-big">${champScore}</div><div class="score-proj">Pre-round projection <strong>${champ === gf?.home ? gfHomeProjection : gfAwayProjection}</strong></div></div>
            <div class="vs-dot">VS</div>
            <div class="team-score">${teamIdentity(runner,'lg')}<div class="score-big">${runnerScore}</div><div class="score-proj">Pre-round projection <strong>${runner === gf?.home ? gfHomeProjection : gfAwayProjection}</strong></div></div>
          </div>
          <div class="button-row"><button class="primary-button" data-action="open-matchup" data-round="${gf?.round || 23}" data-home="${gf?.home || ''}" data-away="${gf?.away || ''}">View Grand Final breakdown</button><button class="secondary-button" data-route="history">League history</button></div>
        </article>
        <aside class="hero-side">
          <article class="card mini-ladder"><div class="section-title"><h2>Regular season ladder</h2><button class="link-button" data-route="ladder">Full ladder</button></div>${ladderRows}</article>
          <article class="card card-pad"><div class="section-title"><h2>Season snapshot</h2></div>
            <div class="stat-strip" style="grid-template-columns:1fr 1fr">
              <div class="stat-box"><span>Minor premiers</span><strong>${esc(team(D.ladder[0].team).owner)}</strong><small>${D.ladder[0].wins}-${D.ladder[0].losses}</small></div>
              <div class="stat-box"><span>Highest score</span><strong>${hp.score.toLocaleString('en-AU')}</strong><small>${esc(team(hp.team).owner)}, Rd ${hp.round}</small></div>
            </div>
          </article>
        </aside>
      </section>

      <section class="dashboard-grid" aria-label="League dashboard">
        <article class="card card-pad"><div class="section-title"><h2>Finals path</h2><button class="link-button" data-route="matchups">All matchups</button></div><div class="finals-list">${finals}</div></article>
        <article class="card card-pad"><div class="section-title"><h2>Latest moves</h2><button class="link-button" data-route="transactions">All moves</button></div><div class="transaction-list">${tx}</div></article>
        <article class="card card-pad"><div class="section-title"><h2>League rules at a glance</h2><button class="link-button" data-route="history">Full rules</button></div><div class="rules-list">
          ${D.rules.notes.map((n,i)=>`<div class="rule-item"><span class="rule-num">${i+1}</span><span>${esc(n)}</span></div>`).join('')}
        </div></article>
      </section>
    `;
  }

  function fixtureCard(round, f, selected) {
    const hs = calcTeamRound(round,f.home).actual; const as = f.away ? calcTeamRound(round,f.away).actual : null;
    const hWin = as != null && hs > as; const aWin = as != null && as > hs,myFixture=teamLoggedIn()&&(f.home===loggedTeamKey()||f.away===loggedTeamKey());
    return `<button class="fixture-card ${selected ? 'active' : ''} ${myFixture?'my-fixture':''}" data-action="select-matchup" data-round="${round}" data-home="${esc(f.home)}" data-away="${esc(f.away || '')}">${myFixture?'<span class="my-fixture-label">YOUR MATCHUP</span>':''}
      <div class="fixture-team ${hWin ? 'winner' : ''}"><span>${esc(team(f.home).name)}</span><strong>${hs ?? '-'}</strong></div>
      ${f.away ? `<div class="fixture-team ${aWin ? 'winner' : ''}"><span>${esc(team(f.away).name)}</span><strong>${as ?? '-'}</strong></div>` : `<div class="empty" style="padding:8px">Bye</div>`}
    </button>`;
  }

  function availabilityBadge(p){
    const st=normalizeAvailabilityStatus(p.availability||'TBC');
    const map={SELECTED:['green','PLAYING'],LIVE:['red','LIVE'],FT:['neutral','FT'],OUT:['red','OUT'],EMERGENCY:['amber','EMG'],INJURED:['red','OUT'],BYE:['neutral','BYE'],BANKED:['blue','OR BANK'],OVERRIDE:['blue','OVERRIDE'],TBC:['neutral','TBC'],MISSING:['amber','SCORE MISSING']};
    if(st==='MISSING')return `<span class="badge amber availability-badge" title="Their club has played but no score was found under this name">SCORE MISSING</span>`;
    const unavailable=unavailableForProjection(st);
    const positiveLive=String(p.gameStatus||'').toUpperCase()==='LIVE'&&Number(p.score||0)>0;
    const displayKey=positiveLive?'LIVE':unavailable?st:String(p.gameStatus||'').toUpperCase()==='LIVE'?'LIVE':String(p.gameStatus||'').toUpperCase()==='FT'&&st!=='BANKED'&&st!=='OVERRIDE'?'FT':st;
    const [tone,label]=map[displayKey]||['neutral',displayKey];
    return `<span class="badge ${tone} availability-badge">${label}</span>`;
  }
  function lineupColumn(round, teamKey, calc) {
    const ranked=[...calc.players].sort((a,b)=>b.liveValue-a.liveValue||b.score-a.score);
    return `<div class="lineup-column"><div class="section-title"><h3>${esc(team(teamKey).name)}</h3><span class="badge neutral">Top ${calc.topN} count</span></div>
      <div class="lineup-head lineup-head-v6"><span>Player</span><span>Status</span><span style="text-align:right">Score</span><span style="text-align:right">Proj.</span></div>
      ${ranked.map((p,i)=>{const counted=calc.liveCounted.has(p.player),banked=p.scoreSource==='Opening Round banked'||p.availability==='BANKED';return `<div class="player-row player-row-v6 ${banked?'banked-row':''}"><div class="player-main"><span class="rank-bubble ${counted?'counted':''}">${i+1}</span><span class="player-name"><strong>${esc(p.player)}${banked?' <span class="score-source">OR bank</span>':''}</strong><small>${esc(p.position)} - ${esc(p.club)}${counted?' - counting':''}</small></span></div><span>${availabilityBadge(p)}</span><span class="score-cell ${p.score===0?'zero':''}">${Math.round(p.score)}</span><span class="projected-cell">${Math.round(p.liveValue)}</span></div>`;}).join('')}
    </div>`;
  }

  function renderMatchupDetail(round, home, away) {
    if (!away) return '<div class="card empty">No opponent for this fixture.</div>';
    const h = calcTeamRound(round, home); const a = calcTeamRound(round, away);
    const hp = winProbability(h.projected, a.projected); const ap = 100 - hp;
    const playedH = h.players.filter(p=>p.played).length; const playedA = a.players.filter(p=>p.played).length;
    const future=futureScoringRound(round);
    const commissionerTools=commissionerLoggedIn()?`<div class="commissioner-matchup-toolbar"><div><span class="badge green">Commissioner Mode</span><small>Official player-score controls are enabled for this matchup.</small></div><button class="secondary-button" id="open-matchup-score-editor">${matchupScoreEditOpen?'Score editor open':'Edit player scores'}</button></div>`:'';
    return `<article class="card matchup-detail">
      <div class="matchup-header">
        <div class="section-title"><div><span class="eyebrow">Round ${round}</span><h2>${roundLabel(round)==='Round '+round?'Head to head':roundLabel(round)}</h2></div></div>
        ${future?`<div class="notice round-rule-note"><strong>Future round preview.</strong> Round ${round} scoring is locked until Round ${effectiveCurrentRound()} is finalised. Approved roster moves are shown, but no scores are imported or counted yet.</div>`:`<div class="notice round-rule-note"><strong>${topPlayersForRound(round)} players count.</strong> ${esc(roundContext(round))}</div>`}
        ${commissionerTools}
        <div class="matchup-hero">
          <div class="team-score">${teamIdentity(home,'lg')}<div class="score-big">${h.actual}</div><div class="score-proj">Live projection <strong>${h.projected}</strong> - ${playedH} scores</div></div>
          <div class="vs-dot">VS</div>
          <div class="team-score">${teamIdentity(away,'lg')}<div class="score-big">${a.actual}</div><div class="score-proj">Live projection <strong>${a.projected}</strong> - ${playedA} scores</div></div>
        </div>
        <div class="section-title" style="margin-top:14px"><h3>Projected win probability</h3><span>${hp}% / ${ap}%</span></div>
        <div class="probability" style="--left:${hp}%"><div class="prob-home">${hp}% ${esc(team(home).owner)}</div><div class="prob-away">${esc(team(away).owner)} ${ap}%</div></div>
      </div>
      ${matchupScoreCorrectionEditor(round,home,away)}
      <div class="lineup-grid">${lineupColumn(round,home,h)}${lineupColumn(round,away,a)}</div>
    </article>`;
  }

  function renderMatchups(parts) {
    const fixtures=effectiveFixtures(),defaultRound=teamLoggedIn()?personalisedCurrentRound():effectiveCurrentRound();
    let round = Number(parts[0] || defaultRound);
    if (!fixtures.some(f=>Number(f.round)===round)) round = Number(fixtures[0]?.round||defaultRound);
    const roundFixtures = fixtures.filter(f => Number(f.round) === round && f.home);
    let selected = null;
    if (parts[1] && parts[2]) selected = roundFixtures.find(f => f.home === parts[1] && f.away === parts[2]);
    if (!selected && teamLoggedIn()) selected = roundFixtures.find(f => f.away && (f.home===loggedTeamKey()||f.away===loggedTeamKey()));
    if (!selected) selected = roundFixtures.find(f => f.away) || roundFixtures[0];
    const displayFixtures=teamLoggedIn()?roundFixtures.slice().sort((a,b)=>Number(!(a.home===loggedTeamKey()||a.away===loggedTeamKey()))-Number(!(b.home===loggedTeamKey()||b.away===loggedTeamKey()))):roundFixtures;
    const opts = [...new Set(fixtures.map(f=>Number(f.round)))].sort((a,b)=>a-b).map(r=>`<option value="${r}" ${r===round?'selected':''}>${roundLabel(r)}</option>`).join('');
    const matchupRuleCopy=openingRoundBankingAllowed(currentSeason())?'Opening Round banking is retained only for the historical 2026 season. PEGS head-to-head fixtures begin in Round 1.':'Each round counts exactly the same number of PEGS player scores as AFL clubs playing that round. There is no Opening Round bank.';
    main.innerHTML = `${pageHeader('Match centre','Head-to-head matchups',matchupRuleCopy,`<div class="filters">${liveFreshnessChip(round)}<label class="screen-reader-only" for="round-select">Round</label><select class="select" id="round-select">${opts}</select></div>`)}
      ${(()=>{const setup=activeSeasonSetup(),op=setup?.openingRound||D.openingRound;if(op?.enabled===false)return `<section class="card opening-bank-card no-opening"><div><span class="eyebrow kicker">Season format</span><h2>${openingRoundBankingAllowed(currentSeason())?'No Opening Round this season':'Opening Round banking retired'}</h2><p>PEGS scoring begins with Round 1. In bye rounds, the number of scores counted equals the number of AFL clubs playing.</p></div></section>`;const setupBankRounds=(setup?.rounds||[]).filter(r=>(r.bankClubs||[]).length).map(r=>Number(r.round)).filter(Number.isFinite),fallbackBankRounds=Object.entries(D.openingRound?.byeBanks||{}).filter(([,clubs])=>Array.isArray(clubs)&&clubs.length).map(([r])=>Number(r)).filter(Number.isFinite),bankRounds=setupBankRounds.length?setupBankRounds:fallbackBankRounds,lastBankRound=bankRounds.length?Math.max(...bankRounds):0,completed=Number(setup?.completedThroughRound||0),current=Number(setup?.currentRound||effectiveCurrentRound()||1);if(!lastBankRound||completed>=lastBankRound||current>lastBankRound)return '';const banks=bankRounds.sort((a,b)=>a-b).map(r=>'R'+r).join(' / ');return `<section class="card opening-bank-card"><div><span class="eyebrow kicker">${esc(op?.label||'Opening Round')}</span><h2>Score bank only - no head-to-head matchup</h2><p>Opening Round scores are banked only for clubs that later have a bye in configured early rounds.</p></div><div class="opening-bank-flow"><span>Opening Round</span><b>→</b><span>${banks}</span></div></section>`;})()}
      <div class="fixture-grid">${displayFixtures.map(f=>fixtureCard(round,f,selected===f)).join('')}</div>
      ${selected ? renderMatchupDetail(round,selected.home,selected.away) : '<div class="card empty">No fixtures in this round.</div>'}`;
    if(selected?.away)bindMatchupScoreEditor(round,selected.home,selected.away);
  }


  function hasScoreCorrections(){return Object.keys(getOverrides()).length>0;}
  function refreshStoredRoundTotals(round){
    const season=currentSeason(),rec=getSeasonResults()?.[String(season)]?.[String(round)];if(!rec)return null;
    const fresh=roundResultFor(round,Boolean(rec.feedGames?.forced));
    const updated={...rec,teamScores:fresh.teamScores,players:fresh.players,correctedAt:new Date().toISOString(),checks:{...(rec.checks||{}),unresolved:[],missing:[]}};
    captureRoundResult(season,round,updated,{update:true,reason:'Score correction'});
    return updated;
  }
  function matchupScoreCorrectionEditor(round,home,away){
    if(!commissionerLoggedIn()||!matchupScoreEditOpen||!away)return '';
    const teamKeys=[home,away].filter(Boolean),defaultTeam=teamKeys[0]||'',players=teamRoundPlayers(round,defaultTeam),first=players[0]?.player||'';
    const current=first?calcTeamRound(round,defaultTeam).players.find(p=>p.player===first)?.score:0;
    return `<section class="matchup-score-editor"><div class="section-title"><div><span class="eyebrow">Commissioner Mode</span><h3>Edit official player score</h3></div><button class="secondary-button" id="close-matchup-score-editor">Close</button></div><div class="notice"><strong>Matchup score override.</strong> Your Commissioner session is already authenticated, so no password re-entry is required. The corrected score becomes official everywhere: this matchup, Results, ladder and finals.</div><div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="matchup-score-team">Team</label><select class="select" id="matchup-score-team">${teamKeys.map(k=>`<option value="${k}">${esc(team(k).name)} (${esc(team(k).owner)})</option>`).join('')}</select></div><div class="field-group"><label for="matchup-score-player">Player</label><select class="select" id="matchup-score-player">${players.map(p=>`<option value="${esc(p.player)}">${esc(p.player)} · ${esc(p.position)}</option>`).join('')}</select></div><div class="field-group"><label for="matchup-score-current">Current official score</label><input class="search-input" id="matchup-score-current" value="${Number(current||0)}" disabled></div><div class="field-group"><label for="matchup-score-new">Corrected score</label><input class="search-input" id="matchup-score-new" type="number" min="0" max="400" step="1" placeholder="Enter score"></div></div><label class="destructive-confirm score-confirm"><input type="checkbox" id="matchup-score-confirm"> <span>I confirm this is the official ${esc(roundLabel(round))} score for the selected player.</span></label><div class="button-row"><button class="primary-button" id="save-matchup-score">Save official score</button><button class="secondary-button" id="clear-matchup-score">Restore original/live score</button></div></section>`;
  }
  function bindMatchupScoreEditor(round,home,away){
    const rerender=()=>renderMatchups([String(round),home,away]);
    document.getElementById('open-matchup-score-editor')?.addEventListener('click',()=>{matchupScoreEditOpen=true;rerender();});
    document.getElementById('close-matchup-score-editor')?.addEventListener('click',()=>{matchupScoreEditOpen=false;rerender();});
    const teamEl=document.getElementById('matchup-score-team'),playerEl=document.getElementById('matchup-score-player'),currentEl=document.getElementById('matchup-score-current'),newEl=document.getElementById('matchup-score-new'),confirmEl=document.getElementById('matchup-score-confirm');
    if(!teamEl||!playerEl)return;
    const refreshCurrent=()=>{const key=teamEl.value,name=playerEl.value,rec=calcTeamRound(round,key).players.find(p=>p.player===name),over=scoreOverride(round,key,name);currentEl.value=Number(rec?.score||0);newEl.value=over===undefined?'':String(over);};
    const refreshPlayers=()=>{const key=teamEl.value;playerEl.innerHTML=teamRoundPlayers(round,key).map(p=>`<option value="${esc(p.player)}">${esc(p.player)} · ${esc(p.position)}</option>`).join('');refreshCurrent();};
    teamEl.addEventListener('change',refreshPlayers);playerEl.addEventListener('change',refreshCurrent);refreshCurrent();
    const requireCommissioner=()=>{if(!commissionerLoggedIn())throw new Error('Commissioner Mode is no longer active. Log in again.');};
    const requireConfirm=()=>{if(!confirmEl.checked)throw new Error('Tick the confirmation box before changing an official score.');};
    document.getElementById('save-matchup-score')?.addEventListener('click',async()=>{try{requireCommissioner();requireConfirm();if(futureScoringRound(round))throw new Error('Future-round scores cannot be edited before the round opens.');const value=Number(newEl.value);if(!Number.isFinite(value)||value<0||value>400)throw new Error('Enter a valid score between 0 and 400.');const key=teamEl.value,name=playerEl.value,old=calcTeamRound(round,key).players.find(p=>p.player===name)?.score??0;const out=await officialChange({label:`${name}’s score changed to ${Math.round(value)}`,audit:'SCORE_CORRECTED',detail:{round,team:key,player:name,from:Number(old),to:Math.round(value)},backupLabel:roundFinalized(round)?null:`Before correcting ${name}’s score`},()=>{const all=getOverrides();all[overrideId(round,key,name)]=Math.round(value);saveOverrides(all);refreshStoredRoundTotals(round);});confirmEl.checked=false;toast(`${name} updated to ${Math.round(value)}.`);offerUndo(out.undo,`${name}’s score changed`);rerender();}catch(e){toast(e.message||'Score could not be changed.');}});
    document.getElementById('clear-matchup-score')?.addEventListener('click',async()=>{try{requireCommissioner();requireConfirm();const key=teamEl.value,name=playerEl.value,all=getOverrides();if(!Object.prototype.hasOwnProperty.call(all,overrideId(round,key,name)))throw new Error('This player does not have a Commissioner score correction.');const old=Number(all[overrideId(round,key,name)]);const out=await officialChange({label:`${name}’s score correction removed`,audit:'SCORE_CORRECTION_REMOVED',detail:{round,team:key,player:name,from:old}},()=>{const next=getOverrides();delete next[overrideId(round,key,name)];saveOverrides(next);refreshStoredRoundTotals(round);});confirmEl.checked=false;toast(`${name} restored to the original/live score.`);offerUndo(out.undo,`${name}’s correction removed`);rerender();}catch(e){toast(e.message||'Score correction could not be removed.');}});
  }


  function renderResults(parts) {
    const fixtures=effectiveFixtures();
    let round = Number(parts[0] || effectiveCurrentRound());
    if (!fixtures.some(f=>Number(f.round)===round)) round = Number(fixtures[0]?.round||effectiveCurrentRound());
    const roundFixtures = fixtures.filter(f => Number(f.round) === round && f.home);
    const options = [...new Set(fixtures.map(f => Number(f.round)))].sort((a,b)=>a-b).map(r=>`<option value="${r}" ${r===round?'selected':''}>${roundLabel(r)}</option>`).join('');
    const completed = roundFixtures.filter(f=>f.away).map(f=>{
      const hs=calcTeamRound(round,f.home).actual; const as=calcTeamRound(round,f.away).actual;
      const winner=hs>as?f.home:(as>hs?f.away:null);
      return `<article class="card card-pad"><div class="final-round">${roundLabel(round)}</div><div class="matchup-hero" style="margin:10px 0 0"><div class="team-score">${teamIdentity(f.home,'sm')}<div class="score-big" style="font-size:38px">${hs??'-'}</div>${winner===f.home?'<span class="badge green">Winner</span>':''}</div><div class="vs-dot" style="width:36px;height:36px;font-size:10px">VS</div><div class="team-score">${teamIdentity(f.away,'sm')}<div class="score-big" style="font-size:38px">${as??'-'}</div>${winner===f.away?'<span class="badge green">Winner</span>':''}</div></div><div class="button-row" style="justify-content:center"><button class="secondary-button" data-action="open-matchup" data-round="${round}" data-home="${f.home}" data-away="${f.away}">Full scorecard</button></div></article>`;
    }).join('');
    const scores=D.teams.map(t=>[t.key,calcTeamRound(round,t.key).actual]).sort((a,b)=>b[1]-a[1]);
    const controls=`<div class="filters"><label class="screen-reader-only" for="results-round-select">Round</label><select class="select" id="results-round-select">${options}</select></div>`;
    const resultsRuleCopy=openingRoundBankingAllowed(currentSeason())?'2026 retains its historical Opening Round banking. From Round 1 onward, the counted-player total follows the season fixture.':'Each round counts exactly the same number of PEGS player scores as AFL clubs playing that round. Opening Round banking is not used.';
    main.innerHTML = `${pageHeader('Scoreboard','Results',resultsRuleCopy,controls)}
      <div class="notice round-rule-note"><strong>Round ${round}: top ${topPlayersForRound(round)} count.</strong> ${esc(roundContext(round))}</div>
      <div class="fixture-grid">${completed || '<div class="card empty">No completed fixtures.</div>'}</div>
      <section class="card ladder-card" style="margin-top:16px"><div class="table-wrap" style="border:0"><table class="data-table"><caption>Round ${round} scoring leaderboard</caption><thead><tr><th>#</th><th>Team</th><th>Score</th><th>Players counted</th></tr></thead><tbody>${scores.map(([k,v],i)=>`<tr><td class="ladder-pos">${i+1}</td><td>${teamIdentity(k,'sm')}</td><td><strong>${Number(v).toLocaleString('en-AU')}</strong></td><td>Top ${topPlayersForRound(round)}</td></tr>`).join('')}</tbody></table></div></section>`;
  }

  function teamValidity(t) {
    const c=t.caps, n=t.counts, r=D.rules;
    return c.main <= r.mainContractCap && c.field <= r.fieldCap && c.rookie <= r.rookieContractCap && n.field <= r.maxFieldPlayers && Object.entries(r.positionMax).every(([p,max]) => (n[p]||0) <= max);
  }

  function teamCard(t) {
    return `<button class="card team-card" style="--accent:${esc(t.accent)};text-align:left" data-action="open-team" data-team="${esc(t.key)}">
      ${teamIdentity(t.key)}
      <div class="badge ${teamValidity(t)?'green':'red'}">${teamValidity(t)?'Roster legal':'Review roster'}</div>
      ${capMeter('Main contracts',t.caps.main,D.rules.mainContractCap)}
      ${capMeter('Field',t.caps.field,D.rules.fieldCap)}
      ${capMeter('Rookie contracts',t.caps.rookie,D.rules.rookieContractCap)}
      <div class="position-chips">${Object.entries(D.rules.positionMax).map(([p,max])=>`<span class="position-chip ${(t.counts[p]||0)===max?'complete':''}">${p} ${t.counts[p]||0}/${max}</span>`).join('')}<span class="position-chip">INT ${t.counts.interchange||0}</span></div>
    </button>`;
  }

  function renderTeams() {
    if(teamLoggedIn()){renderTeamDetail(loggedTeamKey(),true);return;}
    main.innerHTML = `${pageHeader('Franchises','Teams','Current 2026 lists from the workbook, with contract and salary-cap validation built in.')}
      <div class="team-grid">${D.teams.map(t=>teamCard(effectiveTeam(t.key))).join('')}</div>`;
  }

  function directPlayerPortrait(player,size=''){
    const src=playerPhotoUrl(player.player,player.club),initials=String(player.player||'').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase(),usableSrc=src&&!failedPlayerPortraits.has(src),ready=usableSrc&&loadedPlayerPortraits.has(src);
    if(usableSrc)retainPlayerPortrait(src);
    return `<span class="field-player-portrait ${size} ${ready?'photo-ready':''}" title="${esc(player.player)}" aria-hidden="true"><span>${esc(initials||'?')}</span>${usableSrc?`<img ${photoAttr(src)} data-player-portrait="${esc(src)}" alt="" loading="${size==='field'?'eager':'lazy'}" decoding="async" fetchpriority="low" referrerpolicy="no-referrer">`:''}</span>`;
  }

  function aflFieldPlayerCard(player,teamKey=''){
    return `<button type="button" class="afl-field-player player-profile-trigger" title="Open ${esc(player.player)} profile · ${money(player.salary)} · renewal year ${esc(player.contractEnd||'—')}" data-action="open-player-profile" data-team="${esc(teamKey)}" data-player="${esc(player.player)}">
      ${directPlayerPortrait(player,'field')}
      <div class="afl-field-player-copy"><strong>${esc(player.player)}</strong><span>${money(player.salary)}</span><small>Renew ${esc(player.contractEnd||'—')}</small></div>
    </button>`;
  }

  function aflFieldZone(label,players,zoneClass,teamKey=''){
    return `<section class="afl-field-zone ${zoneClass}"><span class="afl-field-zone-label">${esc(label)}</span><div class="afl-field-zone-players">${players.map(p=>aflFieldPlayerCard(p,teamKey)).join('')||'<span class="afl-field-empty">No players</span>'}</div></section>`;
  }

  function teamAflField(roster,teamKey=''){
    const field=roster.filter(p=>String(p.status).toLowerCase()==='field');
    const groups={DEF:[],MID:[],FWD:[],RUC:[]};
    field.forEach(p=>{const pos=String(p.position||'').toUpperCase();if(groups[pos])groups[pos].push(p);});
    Object.values(groups).forEach(rows=>rows.sort((a,b)=>a.player.localeCompare(b.player)));
    return `<div class="afl-field-shell">
      <div class="afl-field-goals top" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="afl-field-markings" aria-hidden="true"><span class="afl-field-centre-square"></span><span class="afl-field-centre-circle"></span><span class="afl-field-arc top"></span><span class="afl-field-arc bottom"></span></div>
      <div class="afl-field-zones">
        ${aflFieldZone('DEF',groups.DEF,'defenders',teamKey)}
        ${aflFieldZone('MID',groups.MID,'mids',teamKey)}
        ${aflFieldZone('RUC',groups.RUC,'rucks',teamKey)}
        ${aflFieldZone('FWD',groups.FWD,'forwards',teamKey)}
      </div>
      <div class="afl-field-goals bottom" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </div>`;
  }

  function rookieFieldCard(player,teamKey=''){
    const onField=String(player.status||'').toLowerCase()==='field';
    return `<button type="button" class="field-rookie-card player-profile-trigger ${onField?'is-on-field':'is-interchange'}" data-action="open-player-profile" data-team="${esc(teamKey)}" data-player="${esc(player.player)}">
      ${directPlayerPortrait(player,'rookie')}
      <span class="field-rookie-copy"><strong>${esc(player.player)}</strong> <span>${esc(player.club)} · ${esc(player.position)}</span> <small>${money(player.salary)} · ${onField?'Currently on Field':'Interchange'}</small></span>
      <span class="field-rookie-status ${onField?'field':'interchange'}">${onField?'FIELD':'INT'}</span>
    </button>`;
  }

  function teamRookieBench(roster,teamKey=''){
    const rookies=roster.filter(p=>String(p.contract||'').toLowerCase()==='rookie').sort((a,b)=>{
      const statusA=String(a.status||'').toLowerCase()==='field'?0:1,statusB=String(b.status||'').toLowerCase()==='field'?0:1;
      return statusA-statusB||String(a.position||'').localeCompare(String(b.position||''))||String(a.player||'').localeCompare(String(b.player||''));
    });
    if(!rookies.length)return '';
    return `<section class="field-rookie-bench" aria-label="Rookie listed players">
      <div class="field-rookie-bench-head"><div><span class="eyebrow">Just off the field</span><h3>Rookie List</h3></div><span class="badge neutral">${rookies.length} rookie${rookies.length===1?'':'s'}</span></div>
      <div class="field-rookie-list">${rookies.map(p=>rookieFieldCard(p,teamKey)).join('')}</div>
    </section>`;
  }

  function rosterListRow(player,teamKey=''){
    return `<button type="button" class="team-roster-list-row player-profile-trigger ${String(player.status).toLowerCase()==='field'?'is-field':'is-interchange'}" data-action="open-player-profile" data-team="${esc(teamKey)}" data-player="${esc(player.player)}">
      <div class="team-roster-list-player">${directPlayerPortrait(player,'list')}<span><strong>${esc(player.player)}</strong> <small>${esc(player.club)} · ${esc(player.position)}</small></span></div>
      <span class="team-roster-contract"><b>${esc(player.contract)}</b><span class="visually-hidden"> contract,</span> <small>Renew ${esc(player.contractEnd||'—')}</small></span>
      <span class="team-roster-salary">${money(player.salary)} <small>${esc(player.status)}</small></span>
    </button>`;
  }

  function playerProfileRoundCeiling(){
    const season=currentSeason(),setup=activeSeasonSetup(),setupRound=Number(setup?.currentRound);
    if(Number.isFinite(setupRound)&&setupRound>0)return Math.floor(setupRound);
    // A completed bundled season is historical, not future data. This check must come
    // before stale live-feed/finalised-state fallbacks: the old backend may only contain
    // early 2026 rounds, but it must not truncate the completed archive.
    if(!setup && season===Number(D.meta?.season||0) && Boolean(D.meta?.seasonComplete)){
      const bundledRounds=Object.keys(D.roundScores||{}).map(Number).filter(r=>Number.isFinite(r)&&r>0);
      return Math.max(Number(D.meta?.completedThroughRound||0),Number(D.meta?.currentRound||0),...(bundledRounds.length?bundledRounds:[1]));
    }
    const feed=getLiveFeed(),feedRound=Number(feed?.round);
    if(Number(feed?.season)===season&&Number.isFinite(feedRound)&&feedRound>0)return Math.floor(feedRound);
    const finalized=Object.keys(getSeasonResults()?.[String(season)]||{}).map(Number).filter(r=>Number.isFinite(r)&&r>0);
    if(finalized.length)return Math.max(...finalized)+1;
    // During a live/incomplete season, never expose bundled future rounds.
    return 1;
  }

  function playerSeasonScoreHistory(name){
    const canon=canonicalPlayerName(name),season=currentSeason(),roundCeiling=playerProfileRoundCeiling(),stored=getSeasonResults()?.[String(season)]||{},rounds=new Set(Object.keys(stored).map(Number).filter(r=>Number.isFinite(r)&&r<=roundCeiling));
    if(Number(D.meta?.season||0)===season)Object.keys(D.roundScores||{}).map(Number).filter(r=>Number.isFinite(r)&&r<=roundCeiling).forEach(r=>rounds.add(r));
    const history=[];
    [...rounds].sort((a,b)=>a-b).forEach(round=>{
      let found=null,foundTeam='';
      const storedPlayers=stored?.[String(round)]?.players||{};
      for(const [teamKey,rows] of Object.entries(storedPlayers)){const rec=(rows||[]).find(p=>canonicalPlayerName(p.player)===canon);if(rec){found=rec;foundTeam=teamKey;break;}}
      if(!found&&Number(D.meta?.season||0)===season){const legacy=D.roundScores?.[String(round)]||{};for(const [teamKey,rows] of Object.entries(legacy)){const rec=(rows||[]).find(p=>canonicalPlayerName(p.player)===canon);if(rec){found=rec;foundTeam=teamKey;break;}}}
      if(!found)return;
      const corrected=foundTeam?scoreOverride(round,foundTeam,found.player):undefined,score=Number(corrected!==undefined?corrected:found.score||0);
      if(score>0)history.push({round,score,team:foundTeam,corrected:corrected!==undefined});
    });
    return history;
  }

  function playerPerformance(name){
    const history=playerSeasonScoreHistory(name),scores=history.map(x=>Number(x.score||0));
    const average=rows=>rows.length?rows.reduce((a,b)=>a+b,0)/rows.length:null;
    return {history,games:scores.length,seasonAvg:average(scores),last3:average(scores.slice(-3)),last5:average(scores.slice(-5)),high:scores.length?Math.max(...scores):null,last:scores.length?scores[scores.length-1]:null,throughRound:playerProfileRoundCeiling()};
  }

  function playerContractRemaining(rec){
    const end=Number(rec?.contractEnd||0),season=currentSeason();if(!end)return null;return Math.max(0,end-season);
  }

  function ensurePlayerProfileDialog(){
    let dialog=document.getElementById('player-profile-dialog');if(dialog)return dialog;
    dialog=document.createElement('dialog');dialog.id='player-profile-dialog';dialog.className='player-profile-dialog commissioner-dialog';dialog.setAttribute('aria-labelledby','player-profile-name');dialog.innerHTML='<div id="player-profile-content"></div>';document.body.appendChild(dialog);
    dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('[data-player-profile-close]'))dismissDialog(dialog);});
    return dialog;
  }

  function showPlayerProfile(teamKey,name){
    const roster=effectiveRosters()?.[teamKey]||[],canon=canonicalPlayerName(name),rec=roster.find(p=>canonicalPlayerName(p.player)===canon)||{player:name},pool=playerPoolRecord(name)||{},perf=playerPerformance(name),dialog=ensurePlayerProfileDialog(),content=dialog.querySelector('#player-profile-content');
    const src=playerPhotoUrl(rec.player,rec.club||pool.club),initials=String(rec.player||'').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase(),remaining=playerContractRemaining(rec),avg=v=>v===null||v===undefined?'—':Number(v).toFixed(1),club=rec.club||pool.club||'—',aflPosition=pool.position||rec.position||'—',pegsPosition=rec.position||aflPosition,currentPrice=Number(pool.price||pool.startPrice||0),recent=[...perf.history].slice(-5).reverse();
    content.innerHTML=`<div class="dialog-head player-profile-dialog-head"><div><span class="eyebrow">${esc(team(teamKey).name)} · Player profile</span><h2 id="player-profile-name">${esc(rec.player)}</h2></div><button type="button" class="icon-button player-profile-close" data-player-profile-close aria-label="Close player profile">×</button></div>
      <div class="player-profile-body">
        <section class="player-profile-hero" style="--player-team-accent:${esc(team(teamKey).accent)}">
          <div class="player-profile-portrait"><span>${esc(initials||'?')}</span>${src?`<img ${photoAttr(src)} alt="${esc(rec.player)}" loading="eager" decoding="async" referrerpolicy="no-referrer" onload="this.parentElement.classList.add('photo-ready')" onerror="this.remove()">`:''}</div>
          <div class="player-profile-identity"><span class="badge neutral">${esc(club)}</span><h3>${esc(rec.player)}</h3><p>${esc(aflPosition)} · PEGS ${esc(pegsPosition)} · ${esc(rec.status||'Current list')}</p><small>${esc(team(teamKey).owner)} · ${esc(team(teamKey).name)}</small></div>
        </section>
        <section class="player-profile-stats" aria-label="${currentSeason()} SuperCoach performance">
          <div class="player-profile-stat"><span>Games played</span><strong>${perf.games}</strong><small>${currentSeason()} through R${perf.throughRound}</small></div>
          <div class="player-profile-stat"><span>Season average</span><strong>${avg(perf.seasonAvg)}</strong><small>${perf.games?`${perf.games} games`:'Current data'}</small></div>
          <div class="player-profile-stat"><span>3-round average</span><strong>${avg(perf.last3)}</strong><small>Last ${Math.min(3,perf.games)||3} games</small></div>
          <div class="player-profile-stat"><span>5-round average</span><strong>${avg(perf.last5)}</strong><small>Last ${Math.min(5,perf.games)||5} games</small></div>
        </section>
        <section class="player-profile-grid">
          <div class="player-profile-detail"><span>Position</span><strong>${esc(aflPosition)}</strong><small>PEGS position: ${esc(pegsPosition)}</small></div>
          <div class="player-profile-detail"><span>Contract / length</span><strong>${esc(rec.contract||'—')}</strong><small>${remaining===null?'Length unavailable':remaining===0?'Renewal due':`${remaining} season${remaining===1?'':'s'} remaining`}</small></div>
          <div class="player-profile-detail"><span>Renewal year</span><strong>${esc(rec.contractEnd||'—')}</strong><small>${rec.contractEnd?`Renew before the ${esc(rec.contractEnd)} season`:'Contract expiry unavailable'}</small></div>
          <div class="player-profile-detail"><span>PEGS salary</span><strong>${money(rec.salary||0)}</strong><small>${esc(rec.status||'Current list')}</small></div>
          <div class="player-profile-detail"><span>Current SC price</span><strong>${currentPrice?money(currentPrice):'—'}</strong><small>${esc(club)}</small></div>
          <div class="player-profile-detail"><span>Season high</span><strong>${perf.high??'—'}</strong><small>${perf.last!==null?`Last score ${perf.last}`:'No scores loaded'}</small></div>
        </section>
        <section class="player-profile-recent"><div class="section-title"><div><span class="eyebrow">Form line · through Round ${perf.throughRound}</span><h3>Recent scores</h3></div></div><div class="player-profile-score-list">${recent.length?recent.map(x=>`<div class="player-profile-score ${x.corrected?'is-corrected':''}"><span>${esc(roundLabel(x.round))}</span><strong>${Math.round(x.score)}</strong>${x.corrected?'<small>Commissioner corrected</small>':'<small>Official score</small>'}</div>`).join(''):'<div class="empty">No completed player scores are available yet.</div>'}</div></section>
      </div>`;
    if(!dialog.open)dialog.showModal();
    requestAnimationFrame(()=>dialog.querySelector('[data-player-profile-close]')?.focus());
  }

  function interchangeRequestPanel(teamKey){
    if(!teamLoggedIn()||String(teamKey)!==loggedTeamKey())return '';
    const closedWhy=swapClosedReason();
    if(closedWhy)return `<section class="card card-pad team-interchange-request is-closed"><div class="section-title"><div><span class="eyebrow">Roster management</span><h2>Interchange Request</h2></div><span class="badge neutral">Closed</span></div><div class="notice">${esc(closedWhy)} Swaps used in ${swapSeason()}: ${swapsUsed(teamKey)} / ${D.rules.maxSwaps}.</div></section>`;
    const rows=effectiveRosters()[teamKey]||[],bench=rows.filter(p=>p.status==='Interchange').sort((a,b)=>a.player.localeCompare(b.player));
    const inRows=bench.length?bench.map((p,i)=>`<div class="swap-in-row"><label class="swap-in-pick"><input type="checkbox" class="swap-in-check" id="proposal-swap-in-${i}" value="${esc(p.player)}"> <span>${esc(p.player)} · ${esc(p.position)} · ${money(p.salary)}</span></label></div>`).join(''):'<div class="empty">No players are on the Interchange.</div>';
    const outSlots=[1,2,3].map(i=>`<div class="field-group"><label for="proposal-swap-out-${i}">Field → Interchange${i>1?` ${i} (optional)`:''}</label><select class="select proposal-swap-out" id="proposal-swap-out-${i}">${playerOptions(teamKey,'Field',i>1?'No player':'Select field player')}</select></div>`).join('');
    return `<section class="card card-pad team-interchange-request"><div class="section-title"><div><span class="eyebrow">Roster management</span><h2>Interchange Request</h2></div><span class="badge neutral">Commissioner approval</span></div><p class="muted-copy">One swap can move several players and counts as one of your ${D.rules.maxSwaps} swaps this season. Send at least one Field player to the Interchange and bring one or more Interchange players onto the Field. Each player coming on needs an open Field spot in his position (a dual-position Rookie can fill any of his positions), and the Field salary cap must still be met. Contracts, salaries and positions stay unchanged.</p><input type="hidden" id="proposal-swap-team" value="${esc(teamKey)}"><div class="interchange-request-grid swap-multi"><fieldset class="swap-in-list"><legend>Interchange → Field</legend>${inRows}</fieldset><div class="swap-out-list">${outSlots}</div></div><div id="proposal-swap-validation" style="margin-top:14px"></div><div class="button-row"><button class="primary-button" id="submit-swap-proposal" disabled>Submit Interchange Request</button></div></section>`;
  }

  function swapSeason(){return Number(rosterCycleState()?.season||currentSeason());}
  function swapsUsed(teamKey,season=swapSeason()){
    const mine=x=>x.type==='Rookie swap'&&String(x.team||'').toUpperCase()===String(teamKey||'').toUpperCase()&&actionSeason(x)===Number(season);
    return visibleLegacyTransactions().filter(mine).length+getCommissionerActions().filter(x=>x.status==='CONFIRMED'&&mine(x)).length;
  }
  function swapActionFor(teamKey,ins,outs){
    ins=(ins||[]).filter(x=>x&&x.player).map(x=>({player:x.player,position:String(x.position||'').toUpperCase()}));outs=[...new Set((outs||[]).filter(Boolean))];
    return {type:'Rookie swap',status:'CONFIRMED',team:teamKey,playersIn:ins,playersOut:outs,playerIn:ins[0]?.player||'',playerInPosition:ins[0]?.position||'',playerOut:outs[0]||'',detail:`${ins.map(x=>`${x.player} → Field${x.position?` (${x.position})`:''}`).join('; ')}; ${outs.map(n=>`${n} → Interchange`).join('; ')}`};
  }
  function swapPayloadLegs(x){const l=swapLegs({playersIn:x?.playersIn,playersOut:x?.playersOut,playerIn:x?.playerIn,playerOut:x?.playerOut});return {ins:l.ins.map(i=>({player:i.player,position:''})),outs:l.outs};}
  // Why a swap can't go ahead, in plain words ('' when it can).
  function swapProblems(teamKey,ins,outs,before=effectiveRosters()){
    const rows=before[teamKey]||[],problems=[];
    if(!ins.length)problems.push('Choose at least one Interchange player to come onto the Field.');
    if(!outs.length)problems.push('Choose at least one Field player to go to the Interchange.');
    for(const leg of ins){const rec=rows.find(p=>p.player===leg.player);if(!rec||rec.status!=='Interchange')problems.push(`${leg.player} is not on the Interchange.`);}
    for(const name of outs){const rec=rows.find(p=>p.player===name);if(!rec||rec.status!=='Field')problems.push(`${name} is not on the Field.`);}
    if(problems.length)return problems;
    const after=effectiveRosters(swapActionFor(teamKey,ins,outs))[teamKey]||[],x=rosterSummary(after);
    for(const [pos,max] of Object.entries(D.rules.positionMax)){if((x.counts[pos]||0)>max)problems.push(`No open ${pos} spot: the Field would have ${x.counts[pos]} ${pos} players (limit ${max}).`);}
    if(x.caps.field>D.rules.fieldCap)problems.push(`The Field salary would be ${money(x.caps.field)}, over the ${money(D.rules.fieldCap)} cap.`);
    if(x.counts.field>D.rules.maxFieldPlayers)problems.push(`The Field would have ${x.counts.field} players (limit ${D.rules.maxFieldPlayers}).`);
    if((x.counts.interchange||0)>3)problems.push(`The Interchange would have ${x.counts.interchange} players (limit 3).`);
    if(!problems.length&&!rosterIsLegal(after))problems.push('The resulting roster breaks a salary, list or Field-position rule.');
    return problems;
  }
  function bindInterchangeRequest(teamKey){
    const panel=document.querySelector('.team-interchange-request'),sv=document.getElementById('proposal-swap-validation'),submitSwap=document.getElementById('submit-swap-proposal');
    if(!panel||!sv||!submitSwap)return;
    const checks=[...panel.querySelectorAll('.swap-in-check')],outSel=[...panel.querySelectorAll('.proposal-swap-out')];
    const picked=()=>({ins:checks.filter(c=>c.checked).map(c=>({player:c.value,position:''})),outs:[...new Set(outSel.map(s=>s.value).filter(Boolean))]});
    const validateSwap=()=>{
      const {ins,outs}=picked(),before=effectiveRosters(),used=swapsUsed(teamKey),dup=outSel.map(s=>s.value).filter(Boolean).length!==outs.length;
      const touched=ins.length||outs.length,problems=touched?swapProblems(teamKey,ins,outs,before):[];
      if(dup)problems.push('The same Field player is chosen twice.');
      if(used>=D.rules.maxSwaps)problems.push(`All ${D.rules.maxSwaps} swaps for ${swapSeason()} have been used.`);
      const ok=Boolean(ins.length&&outs.length)&&!problems.length;
      const after=ins.length&&outs.length?effectiveRosters(swapActionFor(teamKey,ins,outs)):null;
      sv.innerHTML=(after?rosterImpactTeamHtml(teamKey,before[teamKey]||[],after[teamKey]||[],'After proposed interchange request'):'<div class="notice">Tick the Interchange player(s) coming on and choose the Field player(s) going off.</div>')
        +`<div class="notice"><strong>Swaps used in ${swapSeason()}:</strong> ${used} / ${D.rules.maxSwaps}. This request counts as one swap${ins.length+outs.length>2?` (${ins.length} on, ${outs.length} off)`:''}.</div>`
        +(touched&&problems.length?`<div class="notice danger"><strong>This request is blocked.</strong><ul class="swap-problems">${problems.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`:'');
      submitSwap.disabled=!ok;return ok;
    };
    const refresh=()=>validateSwap();
    for(const c of checks)c.addEventListener('change',refresh);
    for(const s of outSel)s.addEventListener('change',refresh);
    refresh();
    submitSwap.addEventListener('click',async()=>{if(!validateSwap())return;const {ins,outs}=picked();try{await submitProposal({type:'SWAP',phase:'In-Season',proposerTeam:teamKey,payload:{playersIn:ins,playersOut:outs,playerIn:ins[0].player,playerOut:outs[0]}});toast('Interchange Request sent to the Commissioner.');renderTeamDetail(teamKey,true);}catch(e){toast(e.message||'Could not submit the Interchange Request.');}});
  }

  function plannerProposalInvolvesTeam(p,teamKey){
    const key=String(teamKey||'').toUpperCase(),type=String(p?.type||'').toUpperCase();
    if(type==='TRADE')return String(p.proposerTeam||'').toUpperCase()===key||String(p.counterpartyTeam||'').toUpperCase()===key;
    return String(p?.proposerTeam||'').toUpperCase()===key&&['DELIST','ELEVATION','RENEWAL'].includes(type);
  }
  function plannerProposalAction(p){
    const x=p?.payload||{},type=String(p?.type||'').toUpperCase();
    if(type==='TRADE')return tradeActionFor(p.proposerTeam,p.counterpartyTeam,x.assetsA||{players:[],picks:[]},x.assetsB||{players:[],picks:[]},x.conditionalDelistsA||[],x.conditionalDelistsB||[]);
    if(type==='DELIST')return {type:'Delisted',status:'CONFIRMED',team:p.proposerTeam,players:[...(x.players||[])]};
    if(type==='ELEVATION'){const phase=normalizedDraftType(p.phase||'Pre-Season'),season=Number(x.season||elevationSeasonFor(phase)),terms=rookieElevationTerms(phase,season),master=currentSupercoachPlayer(x.player,phase);return {type:'Rookie elevation',status:'CONFIRMED',team:p.proposerTeam,player:x.player,newSalary:Number(master?.price||x.newSalary||0),newPosition:String(x.position||'').toUpperCase(),contractEnd:terms.contractEnd,contractTermYears:terms.years,listStatus:terms.listStatus};}
    if(type==='RENEWAL'){const season=Number(x.season||rosterCycleState().season||currentSeason()),master=currentSupercoachPlayer(x.player,'Pre-Season');return {type:'Renewal',status:'CONFIRMED',team:p.proposerTeam,player:x.player,newSalary:Number(master?.price||x.newSalary||0),newPosition:String(x.position||'').toUpperCase(),contractEnd:season+3,contractTermYears:3};}
    return null;
  }
  function plannerProposalAutoIncluded(p){
    const type=String(p?.type||'').toUpperCase(),status=String(p?.status||'').toUpperCase();
    if(type==='TRADE')return status==='AWAITING_COMMISSIONER';
    return ['DELIST','ELEVATION','RENEWAL'].includes(type)&&activeProposalStatus(status);
  }
  function plannerProposalIncluded(p){
    return plannerProposalAutoIncluded(p)||(String(p?.type||'').toUpperCase()==='TRADE'&&plannerPreviewTradeIds.has(String(p.id)));
  }
  function plannerProposals(teamKey){
    const windowPhase=rosterCyclePhaseWindow(rosterCycleState().phase),wanted=windowPhase?normalizedDraftType(windowPhase):'';
    return proposalCache.filter(p=>activeProposalStatus(p.status)&&plannerProposalInvolvesTeam(p,teamKey)&&(!wanted||normalizedDraftType(p.phase||'Pre-Season')===wanted)).sort((a,b)=>String(a.createdAt||'').localeCompare(String(b.createdAt||'')));
  }
  function plannerContext(teamKey,{includePreview=true}={}){
    const current=effectiveRosters(),proposals=plannerProposals(teamKey),included=proposals.filter(p=>plannerProposalAutoIncluded(p)||(includePreview&&String(p?.type||'').toUpperCase()==='TRADE'&&plannerPreviewTradeIds.has(String(p.id)))),actions=included.map(plannerProposalAction).filter(Boolean),cycle=rosterCycleState();
    let projected=effectiveRosters(actions),autoRookieExpiries=[];
    if(String(cycle.phase||'')==='PRESEASON_WINDOW_OPEN'){
      autoRookieExpiries=(projected[teamKey]||[]).filter(r=>String(r.contract||'').toLowerCase()==='rookie').map(r=>r.player);
      if(autoRookieExpiries.length)projected=effectiveRosters([...actions,{type:'Delisted',status:'CONFIRMED',team:teamKey,players:autoRookieExpiries,phase:'Pre-Season',automatic:true,reason:'PRESEASON_ROOKIE_EXPIRY'}]);
    }
    const currentRows=current[teamKey]||[],projectedRows=projected[teamKey]||[];
    return {current,currentRows,projected,projectedRows,proposals,included,actions,autoRookieExpiries,currentSummary:rosterSummary(currentRows),projectedSummary:rosterSummary(projectedRows),legal:rosterIsLegal(projectedRows)};
  }
  function plannerIssueList(rows){
    const x=rosterSummary(rows),issues=[];
    if(x.caps.main>D.rules.mainContractCap)issues.push(`${money(x.caps.main-D.rules.mainContractCap)} over the Main salary cap`);
    if(x.caps.field>D.rules.fieldCap)issues.push(`${money(x.caps.field-D.rules.fieldCap)} over the Field salary cap`);
    if(x.caps.rookie>D.rules.rookieContractCap)issues.push(`${money(x.caps.rookie-D.rules.rookieContractCap)} over the Rookie salary cap`);
    if((x.counts.main||0)>28)issues.push(`${x.counts.main-28} too many Main contracts`);
    if((x.counts.rookie||0)>3)issues.push(`${x.counts.rookie-3} too many Rookie contracts`);
    if((x.counts.field||0)>D.rules.maxFieldPlayers)issues.push(`${x.counts.field-D.rules.maxFieldPlayers} too many Field players`);
    if(x.counts.invalidFieldPositions)issues.push(`${x.counts.invalidFieldPositions} Field player${x.counts.invalidFieldPositions===1?' has':'s have'} an invalid PEGS position`);
    Object.entries(D.rules.positionMax).forEach(([pos,max])=>{const over=Number(x.counts[pos]||0)-Number(max);if(over>0)issues.push(`${over} too many ${pos}`);});
    Object.entries(D.rules.positionMax).forEach(([pos,max])=>{const over=Number(x.counts.mainPositions?.[pos]||0)-Number(max);if(over>0)issues.push(`${over} too many ${pos} on Main contracts`);});
    if((x.counts.interchange||0)>3)issues.push(`${x.counts.interchange-3} too many on the Interchange (Rookie List)`);
    return issues;
  }
  function plannerDraftNeedsHtml(rows){
    const x=rosterSummary(rows),mainVacancies=Math.max(0,28-Number(x.counts.main||0)),rookieVacancies=Math.max(0,3-Number(x.counts.rookie||0)),mainRoom=Number(D.rules.mainContractCap)-Number(x.caps.main||0),rookieRoom=Number(D.rules.rookieContractCap)-Number(x.caps.rookie||0),avg=mainVacancies&&mainRoom>0?Math.floor(mainRoom/mainVacancies):0;
    const positionRoom=Object.entries(D.rules.positionMax).map(([pos,max])=>({pos,room:Math.max(0,Number(max)-Number(x.counts[pos]||0))}));
    return `<section class="planner-draft-needs"><div class="planner-subhead"><div><span class="eyebrow">Draft planning</span><h3>What this roster leaves you</h3></div></div><div class="planner-draft-grid"><div><span>Main vacancies</span><strong>${mainVacancies}</strong><small>to 28 Main contracts</small></div><div><span>Main salary room</span><strong class="${mainRoom<0?'planner-bad':''}">${money(mainRoom)}</strong><small>${mainVacancies&&mainRoom>0?`${money(avg)} average per vacancy`:'after projected moves'}</small></div><div><span>Rookie vacancies</span><strong>${rookieVacancies}</strong><small>${money(rookieRoom)} Rookie cap room</small></div></div><div class="planner-position-room">${positionRoom.map(v=>`<span><b>${v.pos}</b>${v.room} Field opening${v.room===1?'':'s'}</span>`).join('')}</div></section>`;
  }
  function plannerMoveImpact(teamKey,p){
    const action=plannerProposalAction(p),before=effectiveRosters(),after=action?effectiveRosters(action):before,b=rosterSummary(before[teamKey]||[]),a=rosterSummary(after[teamKey]||[]);
    return {main:a.caps.main-b.caps.main,rookie:a.caps.rookie-b.caps.rookie,field:a.counts.field-b.counts.field,mainCount:a.counts.main-b.counts.main};
  }
  function plannerMoveCardHtml(teamKey,p){
    const type=String(p.type||'').toUpperCase(),status=String(p.status||'').toUpperCase(),included=plannerProposalIncluded(p),auto=plannerProposalAutoIncluded(p),impact=plannerMoveImpact(teamKey,p),tradeWaiting=type==='TRADE'&&status==='AWAITING_COUNTERPARTY',statusLabel=status.replaceAll('_',' '),tone=included?'green':tradeWaiting?'amber':'neutral';
    const title=type==='TRADE'?'Trade':type==='DELIST'?'Delisting':type==='RENEWAL'?'Contract renewal':'Rookie elevation';
    const signedMoney=v=>`${v>0?'+':'−'}${money(Math.abs(v))}`,impacts=[impact.main?`Main ${signedMoney(impact.main)}`:'Main —',impact.rookie?`Rookie ${signedMoney(impact.rookie)}`:'Rookie —',impact.mainCount?`Main list ${impact.mainCount>0?'+':''}${impact.mainCount}`:'Main list —'];
    const previewButton=tradeWaiting?`<button type="button" class="secondary-button compact-button planner-preview-trade ${included?'is-included':''}" data-action="planner-trade-toggle" data-proposal-id="${esc(String(p.id))}">${included?'Remove from scenario':'Preview in scenario'}</button>`:'';
    return `<article class="planner-move-card ${included?'is-included':''}"><div class="planner-move-head"><div><span class="badge ${tone}">${included?'IN PROJECTED':statusLabel}</span><strong>${esc(title)}</strong></div>${previewButton}</div><p>${esc(proposalSummary(p))}</p><div class="planner-impact-chips">${impacts.map(v=>`<span>${esc(v)}</span>`).join('')}</div><small>${auto?'Automatically included because this move is awaiting Commissioner approval.':tradeWaiting?'Not included until the other coach accepts it, unless you preview it here.':'Included in your current planning scenario.'}</small></article>`;
  }
  function rosterModeSwitchHtml(teamKey,ctx){
    if(!teamLoggedIn()||String(teamKey)!==loggedTeamKey())return '';
    const cycle=rosterCycleState(),phase=String(cycle.phase||''),windowOpen=['PRESEASON_WINDOW_OPEN','MIDSEASON_WINDOW_OPEN'].includes(phase);
    if(!windowOpen&&!ctx.proposals.length)return '';
    const label=phase==='PRESEASON_WINDOW_OPEN'?'Preseason roster window':phase==='MIDSEASON_WINDOW_OPEN'?'Mid-Season roster window':'Roster planning';
    const pending=ctx.proposals.length,plannerActive=teamRosterViewMode==='PLANNER';
    return `<section class="roster-mode-shell card"><div class="roster-mode-copy"><span class="eyebrow">${esc(label)}</span><strong>${plannerActive?'Planner Mode':'Current Mode'}</strong><small>${plannerActive?'A live projection only. Pending list moves are applied here so you can see the roster you are building for the draft.':'Your official roster only. Pending requests never alter this view until the Commissioner approves them.'}</small></div><div class="roster-view-switch roster-mode-switch" role="group" aria-label="Roster mode"><button type="button" class="${plannerActive?'':'active'}" data-action="roster-planner-view" data-view="CURRENT">Current roster</button><button type="button" class="${plannerActive?'active':''}" data-action="roster-planner-view" data-view="PLANNER">Planner <span>${pending}</span></button></div></section>`;
  }

  function autoRenewalsFor(teamKey,season){return getCommissionerActions().filter(a=>a.status==='CONFIRMED'&&a.type==='Renewal'&&a.reason==='AUTO_RENEWAL'&&String(a.team||'').toUpperCase()===String(teamKey||'').toUpperCase()&&Number(a.season)===Number(season));}
  function plannerRenewalOverviewHtml(teamKey,ctx){
    const cycle=rosterCycleState(),season=Number(cycle.season||currentSeason()),open=cycle.phase==='PRESEASON_WINDOW_OPEN';
    if(!String(cycle.phase||'').startsWith('PRESEASON'))return '';
    const renewed=autoRenewalsFor(teamKey,season),rows=effectiveRosters()[teamKey]||[],mine=teamLoggedIn()&&String(teamKey)===loggedTeamKey(),illegal=open&&!rosterIsLegal(rows);
    if(!renewed.length&&!illegal)return '';
    const items=renewed.map((a,i)=>{const rec=rows.find(r=>r.player===a.player);if(!rec)return `<div class="planner-renewal-row"><div><strong>${esc(a.player)}</strong><small>Renewed, then delisted</small></div></div>`;
      const sc=currentSupercoachPlayer(a.player,'Pre-Season'),positions=positionChoices(sc?.position||''),cur=String(rec.position||'').toUpperCase(),dual=positions.length>1&&positions.includes(cur);
      return `<div class="planner-renewal-row" data-renewal-player="${esc(rec.player)}"><div><strong>${esc(rec.player)}</strong><small>Renewed for 3 seasons · ${money(rec.salary||0)} (was ${money(a.oldSalary||0)})</small></div><div class="planner-renewal-terms">${dual&&open&&mine?`<label for="renewal-pos-${i}">Position for the whole new contract</label><select class="select planner-renewal-position" id="renewal-pos-${i}">${positions.map(p=>`<option value="${esc(p)}" ${p===cur?'selected':''}>${esc(p)}</option>`).join('')}</select><button type="button" class="secondary-button compact-button planner-renewal-save" data-player="${esc(rec.player)}" disabled>Save position</button>`:`<span>${esc(cur)}</span><small>${dual?'Position for the new contract':'His only SuperCoach position'}</small>`}</div></div>`;}).join('');
    return `<section class="planner-renewals"><div class="planner-subhead"><div><span class="eyebrow">Pre-Season renewals</span><h3>${renewed.length?'Contracts renewed automatically':'Your list is outside the rules'}</h3></div>${renewed.length?`<span class="badge neutral">${renewed.length} RENEWED</span>`:''}</div>${renewed.length?`<p>Every Main contract that expired renewed automatically for 3 seasons at its ${season} SuperCoach price when the window opened.${open?' A dual-position player can be set to either of his positions for the whole new contract.':''}</p>`:''}${illegal?`<div class="notice danger renewal-illegal"><strong>Your list is outside the rules:</strong> ${esc(plannerIssueList(rows).join(' · '))}. Delist players (Moves → Delist players) to get back within the rules. The window can't close until every list is legal.</div>`:''}${renewed.length?`<div class="planner-renewal-list">${items}</div>`:''}</section>`;
  }
  function renewalsCardHtml(teamKey){const html=plannerRenewalOverviewHtml(teamKey,null);return html?`<section class="card card-pad team-renewals-card">${html}</section>`:'';}

  function bindPlannerRenewals(teamKey,ctx){
    if(!teamLoggedIn()||String(teamKey)!==loggedTeamKey()||String(rosterCycleState().phase)!=='PRESEASON_WINDOW_OPEN')return;
    document.querySelectorAll('.planner-renewal-row').forEach(row=>{
      const sel=row.querySelector('.planner-renewal-position'),btn=row.querySelector('.planner-renewal-save');if(!sel||!btn)return;
      const initial=sel.value;sel.addEventListener('change',()=>{btn.disabled=sel.value===initial;});
      btn.addEventListener('click',async()=>{btn.disabled=true;const player=btn.dataset.player||'',pos=String(sel.value||'').toUpperCase();
        try{await submitProposal({type:'RENEWAL_POSITION',phase:'Pre-Season',proposerTeam:teamKey,payload:{player,position:pos}});toast(`${player} is now a ${pos} for his new contract.`);renderTeamDetail(teamKey,true);}
        catch(e){btn.disabled=false;toast(e.message||'Could not change the position.');}});
    });
  }

  function rosterPlannerHtml(teamKey,ctx){
    if(!teamLoggedIn()||String(teamKey)!==loggedTeamKey())return '';
    const cycle=rosterCycleState(),phase=String(cycle.phase||''),windowOpen=['PRESEASON_WINDOW_OPEN','MIDSEASON_WINDOW_OPEN'].includes(phase),issues=plannerIssueList(ctx.projectedRows),current=ctx.currentSummary,projected=ctx.projectedSummary,phaseLabel=phase==='PRESEASON_WINDOW_OPEN'?'Preseason':phase==='MIDSEASON_WINDOW_OPEN'?'Mid-Season':'Roster planning';
    if(!windowOpen&&!ctx.proposals.length)return '';
    const delta=(after,before)=>after-before,mainDelta=delta(projected.caps.main,current.caps.main),rookieDelta=delta(projected.caps.rookie,current.caps.rookie);
    return `<section class="card card-pad roster-planner planner-workspace"><div class="planner-workspace-intro"><div><span class="eyebrow">${esc(phaseLabel)} list management</span><h2>Build the roster you want to take into the draft</h2><p>This is a planning workspace. Agreed trades and Interchange Requests still awaiting Commissioner approval are applied to the projection below. Delistings and Rookie elevations take effect as soon as you confirm them, and expired contracts renewed automatically when the window opened. In preseason, every Rookie contract still remaining after those moves is also treated as expiring at window close. Your Current roster remains untouched until approval/closure.</p></div><div class="planner-workspace-actions"><button type="button" class="primary-button" data-route="transactions">Manage roster requests</button><small>Trades (Commissioner approval), delistings and Rookie elevations (immediate).</small></div></div>
      <div class="planner-kpis"><div><span>Projected Main salary</span><strong class="${projected.caps.main>D.rules.mainContractCap?'planner-bad':''}">${money(projected.caps.main)}</strong><small>${mainDelta?`${mainDelta>0?'+':''}${money(mainDelta)} vs official`:'No change'} · cap ${money(D.rules.mainContractCap)}</small></div><div><span>Projected Rookie salary</span><strong class="${projected.caps.rookie>D.rules.rookieContractCap?'planner-bad':''}">${money(projected.caps.rookie)}</strong><small>${rookieDelta?`${rookieDelta>0?'+':''}${money(rookieDelta)} vs official`:'No change'} · cap ${money(D.rules.rookieContractCap)}</small></div><div><span>Main contracts</span><strong>${projected.counts.main||0} / 28</strong><small>${current.counts.main||0} on official roster</small></div><div><span>Rookie contracts</span><strong>${projected.counts.rookie||0} / 3</strong><small>${current.counts.rookie||0} on official roster</small></div></div>
      <div class="planner-position-grid">${Object.entries(D.rules.positionMax).map(([pos,max])=>`<div class="${Number(projected.counts[pos]||0)>Number(max)?'is-over':''}"><span>${pos}</span><strong>${projected.counts[pos]||0} / ${max}</strong><small>${Number(projected.counts[pos]||0)-Number(current.counts[pos]||0)===0?'No change':`${Number(projected.counts[pos]||0)-Number(current.counts[pos]||0)>0?'+':''}${Number(projected.counts[pos]||0)-Number(current.counts[pos]||0)} projected`}</small></div>`).join('')}</div>
      <div class="planner-verdict ${ctx.legal?'is-legal':'is-review'}"><div><span>${ctx.legal?'✓':'!'}</span><div><strong>${ctx.legal?'Projected roster passes the current roster rules':'Projected roster still requires changes'}</strong><small>${ctx.legal?'Use the vacancy and salary-room figures below to plan the draft.':issues.join(' · ')}</small></div></div></div>
      ${plannerRenewalOverviewHtml(teamKey,ctx)}
      ${ctx.autoRookieExpiries?.length?`<div class="notice amber planner-rookie-expiry"><strong>Automatic preseason Rookie expiry:</strong> ${esc(ctx.autoRookieExpiries.join(', '))} ${ctx.autoRookieExpiries.length===1?'is':'are'} removed from this projection because any Rookie not elevated by the end of the preseason roster window is automatically delisted into the draft pool.</div>`:''}
      <div class="planner-layout"><section><div class="planner-subhead"><div><span class="eyebrow">Pending / planned moves</span><h3>${ctx.proposals.length?`${ctx.proposals.length} move${ctx.proposals.length===1?'':'s'} affecting this window`:'No submitted requests affecting the projection'}</h3></div><button type="button" class="secondary-button compact-button" data-route="transactions">Open Moves</button></div><div class="planner-move-list">${ctx.proposals.length?ctx.proposals.map(p=>plannerMoveCardHtml(teamKey,p)).join(''):'<div class="empty">No submitted moves are pending. Preseason Rookie expiries are still reflected automatically in the projected roster above.</div>'}</div></section>${plannerDraftNeedsHtml(ctx.projectedRows)}</div></section>`;
  }
  function commissionerProjectedRosterHtml(teamKey){
    const ctx=plannerContext(teamKey,{includePreview:false}),issues=plannerIssueList(ctx.projectedRows),x=ctx.projectedSummary;
    return `<div class="commissioner-planner-summary"><strong>Combined pending-move outlook · ${esc(team(teamKey).name)}</strong><span class="badge ${ctx.legal?'green':'red'}">${ctx.legal?'PROJECTED LEGAL':'PROJECTED REVIEW'}</span><small>Main ${money(x.caps.main)} / ${money(D.rules.mainContractCap)} · Rookie ${money(x.caps.rookie)} / ${money(D.rules.rookieContractCap)} · Main list ${x.counts.main||0}/28${issues.length?` · ${esc(issues.join(' · '))}`:''}</small></div>`;
  }

  function renderTeamDetail(key,personalizedLanding=false) {
    const t = effectiveTeam(key);
    const planner=plannerContext(t.key),phase=String(rosterCycleState().phase||''),plannerAvailable=teamLoggedIn()&&String(t.key)===loggedTeamKey()&&(['PRESEASON_WINDOW_OPEN','MIDSEASON_WINDOW_OPEN'].includes(phase)||planner.proposals.length>0);
    if(!plannerAvailable)teamRosterViewMode='CURRENT';
    const plannerMode=plannerAvailable&&teamRosterViewMode==='PLANNER',officialRoster=(effectiveRosters()[t.key]||[]),roster=plannerMode?planner.projectedRows:officialRoster;
    const displaySummary=rosterSummary(roster),displayLegal=rosterIsLegal(roster);
    warmTeamPortraitCache(t.key);
    const regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),regularScores=completedTeamFixtures(t.key).filter(x=>Number(x.round)<=regular).map(x=>Number(x.ownScore||0)).filter(Number.isFinite);
    const avg = regularScores.length ? Math.round(regularScores.reduce((a,b)=>a+b,0)/regularScores.length) : 0;
    const filters = ['ALL','DEF','MID','FWD','RUC','INTERCHANGE'];
    const visible = roster.filter(p => selectedRosterFilter === 'ALL' || (selectedRosterFilter === 'INTERCHANGE' ? p.status === 'Interchange' : positionChoices(p.position).includes(selectedRosterFilter)));
    const posRank = p => ['DEF','MID','FWD','RUC'].indexOf(positionChoices(p.position)[0]||'');
    const rows = [...visible].sort((a,b)=> (a.status===b.status?0:(a.status==='Field'?-1:1)) || posRank(a)-posRank(b) || a.player.localeCompare(b.player));
    const teamViewControls=personalizedLanding?`<div class="my-team-view-controls"><span class="badge green">YOUR TEAM</span><label class="screen-reader-only" for="team-view-select">View another team</label><select class="select" id="team-view-select">${D.teams.map(x=>`<option value="${x.key}" ${x.key===t.key?'selected':''}>${esc(x.name)} (${esc(x.owner)})</option>`).join('')}</select></div>`:`<button class="secondary-button" data-route="teams">${teamLoggedIn()?'Back to My Team':'Back to teams'}</button>`;
    const officialHead=`<section class="card team-detail-head"><div class="team-figurehead-hero">${figurehead(t.key,'lg')}<span>${esc(figureheadPlayer(t.key).player)}</span></div><div><span class="badge ${displayLegal?'green':'red'}">${displayLegal?'All cap tests passed':'Roster requires review'}</span><h1>${esc(t.owner)}</h1><p>${esc(t.name)} - ${esc(t.code)}</p><div class="stat-strip" style="grid-template-columns:repeat(3,1fr);margin-bottom:0"><div class="stat-box"><span>Team score avg</span><strong>${avg}</strong></div><div class="stat-box"><span>Field players</span><strong>${displaySummary.counts.field}</strong></div><div class="stat-box"><span>Interchange</span><strong>${displaySummary.counts.interchange}</strong></div></div></div><div class="cap-stack">${capMeter('Main contract cap',displaySummary.caps.main,D.rules.mainContractCap)}${capMeter('Field cap',displaySummary.caps.field,D.rules.fieldCap)}${capMeter('Rookie contract cap',displaySummary.caps.rookie,D.rules.rookieContractCap)}</div></section>`;
    main.innerHTML = `${pageHeader(personalizedLanding?'My Franchise':'Franchise profile',t.name,plannerMode?`Planner projection · ${roster.length} players after included moves`:`Coach: ${t.owner} - ${officialRoster.length} contracted players`,teamViewControls)}
      ${rosterModeSwitchHtml(t.key,planner)}
      ${plannerMode?rosterPlannerHtml(t.key,planner):officialHead}
      ${plannerMode?'':renewalsCardHtml(t.key)+interchangeRequestPanel(t.key)}
      <section class="team-roster-field-layout ${plannerMode?'is-projected planner-roster-display':''}">
        <div class="team-roster-list-panel">
          <div class="team-roster-panel-head"><div><span class="eyebrow">${plannerMode?'Projected contracted list':'Contracted list'}</span><h2>${plannerMode?'Before-draft player list':'Player list'}</h2></div><span class="badge ${plannerMode?'blue':'neutral'}">${plannerMode?'PLANNER · ':''}${visible.length} shown</span></div>
          <div class="roster-tabs" role="group" aria-label="Roster filter">${filters.map(f=>`<button class="tab-button ${selectedRosterFilter===f?'active':''}" data-action="roster-filter" data-filter="${f}">${f==='INTERCHANGE'?'Interchange':f}</button>`).join('')}</div>
          <div class="team-roster-list">${rows.map(p=>rosterListRow(p,t.key)).join('')||'<div class="empty">No players match this filter.</div>'}</div>
        </div>
        <div class="team-afl-field-panel">
          <div class="team-roster-panel-head"><div><span class="eyebrow">${plannerMode?'Projected starting field':'Starting field'}</span><h2>${plannerMode?'Before-draft field':'On-field 28'}</h2></div><span class="badge ${plannerMode?'blue':'green'}">${plannerMode?'PLANNER · ':''}${roster.filter(p=>String(p.status).toLowerCase()==='field').length} players</span></div>
          ${teamAflField(roster,t.key)}
          ${teamRookieBench(roster,t.key)}
        </div>
      </section>`;
    bindPlannerRenewals(t.key,planner);if(!plannerMode)bindInterchangeRequest(t.key);
  }

  function recentTeamScores(teamKey, n=5) {
    if(activeSeasonSetup()) return Object.entries(getSeasonResults()?.[String(currentSeason())]||{}).sort((a,b)=>Number(a[0])-Number(b[0])).map(([,v])=>Number(v.teamScores?.[teamKey]||0)).filter(Boolean).slice(-n);
    if(hasScoreCorrections())return Object.entries(D.roundTotals).filter(([r])=>Number(r)<=20).sort((a,b)=>Number(a[0])-Number(b[0])).map(([r])=>Number(calcTeamRound(Number(r),teamKey).actual||0)).filter(Boolean).slice(-n);
    return Object.entries(D.roundTotals).filter(([r])=>Number(r)<=20).sort((a,b)=>Number(a[0])-Number(b[0])).map(([,v])=>Number(v[teamKey]||0)).filter(Boolean).slice(-n);
  }

  function recentTeamForm(teamKey,n=5){
    const setup=activeSeasonSetup(),regular=Number(setup?.pegsRegularRounds||20),fixtures=(setup?.pegsFixtures?.length?setup.pegsFixtures:D.fixtures||[]).filter(f=>Number(f.round)<=regular&&f.home&&f.away&&(f.home===teamKey||f.away===teamKey)).sort((a,b)=>Number(a.round)-Number(b.round)),results=setup?(getSeasonResults()?.[String(currentSeason())]||{}):null,out=[];
    for(const f of fixtures){
      let hs=0,as=0,complete=false;
      if(setup){const rr=results[String(f.round)];if(!rr)continue;hs=Number(rr.teamScores?.[f.home]||0);as=Number(rr.teamScores?.[f.away]||0);complete=Boolean(rr.finalizedAt||roundFinalized(f.round));}
      else {const totals=D.roundTotals?.[String(f.round)]||D.roundTotals?.[Number(f.round)];if(!totals)continue;if(hasScoreCorrections()){hs=Number(calcTeamRound(Number(f.round),f.home).actual||0);as=Number(calcTeamRound(Number(f.round),f.away).actual||0);}else{hs=Number(totals[f.home]||0);as=Number(totals[f.away]||0);}complete=Boolean(hs||as);}
      if(!complete)continue;
      const own=f.home===teamKey?hs:as,opp=f.home===teamKey?as:hs;
      out.push(own>opp?'W':own<opp?'L':'D');
    }
    return out.slice(-n);
  }

  function formBars(teamKey) {
    const form=recentTeamForm(teamKey,5);
    return `<div class="form-results" aria-label="Last five results: ${form.join(', ')}">${form.length?form.map(v=>`<span class="${v==='W'?'win':v==='L'?'loss':'draw'}" title="${v==='W'?'Win':v==='L'?'Loss':'Draw'}">${v}</span>`).join(''):'<span class="empty-form">—</span>'}</div>`;
  }

  function effectiveLadder(){
    const setup=seasonDisplaySetup(),results=getSeasonResults()?.[String(currentSeason())]||{};
    if(!setup&&!hasScoreCorrections())return D.ladder;
    if(!setup&&hasScoreCorrections()){const rows=Object.fromEntries(D.teams.map(t=>[t.key,{position:0,team:t.key,played:0,wins:0,losses:0,draws:0,pf:0,pa:0,points:0,percentage:0}]));for(const f of (D.fixtures||[]).filter(x=>Number(x.round)<=20&&x.home&&x.away)){const hs=Number(calcTeamRound(Number(f.round),f.home).actual||0),as=Number(calcTeamRound(Number(f.round),f.away).actual||0);if(!hs&&!as)continue;const h=rows[f.home],a=rows[f.away];if(!h||!a)continue;h.played++;a.played++;h.pf+=hs;h.pa+=as;a.pf+=as;a.pa+=hs;if(hs>as){h.wins++;a.losses++;h.points+=4;}else if(as>hs){a.wins++;h.losses++;a.points+=4;}else{h.draws++;a.draws++;h.points+=2;a.points+=2;}}const arr=Object.values(rows);arr.forEach(r=>r.percentage=r.pa?100*r.pf/r.pa:(r.pf?999:0));arr.sort((a,b)=>b.points-a.points||b.percentage-a.percentage||b.pf-a.pf);arr.forEach((r,i)=>r.position=i+1);return arr;}
    const regular=Number(setup.pegsRegularRounds||20),regularFixtures=(setup.pegsFixtures||[]).filter(f=>Number(f.round)<=regular&&f.away),hasRegularResults=Object.keys(results).some(r=>Number(r)<=regular);
    // When the live 2026 setup was activated after the regular season, preserve
    // the workbook ladder until real regular-season rounds exist in shared state.
    if(currentSeason()===Number(D.meta.season)&&!hasRegularResults)return D.ladder;
    const rows=Object.fromEntries(D.teams.map(t=>[t.key,{position:0,team:t.key,played:0,wins:0,losses:0,draws:0,pf:0,pa:0,points:0,percentage:0}]));
    for(const f of regularFixtures){
      const rr=results[String(f.round)]; if(!rr)continue; const hs=Number(rr.teamScores?.[f.home]||0),as=Number(rr.teamScores?.[f.away]||0); if(!hs&&!as)continue;
      const h=rows[f.home],a=rows[f.away]; if(!h||!a)continue; h.played++;a.played++;h.pf+=hs;h.pa+=as;a.pf+=as;a.pa+=hs;
      if(hs>as){h.wins++;a.losses++;h.points+=4;} else if(as>hs){a.wins++;h.losses++;a.points+=4;} else {h.draws++;a.draws++;h.points+=2;a.points+=2;}
    }
    const arr=Object.values(rows); arr.forEach(r=>r.percentage=r.pa?100*r.pf/r.pa:(r.pf?999:0)); arr.sort((a,b)=>b.points-a.points||b.percentage-a.percentage||b.pf-a.pf); arr.forEach((r,i)=>r.position=i+1); return arr;
  }
  function renderLadder() {
    const personalised=teamLoggedIn(),ladderData=personalised?personalisedLadderData():effectiveLadder(),myKey=loggedTeamKey(),myRow=personalised?ladderData.find(r=>r.team===myKey):null,formFor=personalised?personalisedFormBars:formBars;
    const rows=ladderData.map(r=>`<tr class="${r.position<=4?'ladder-row-highlight':''} ${myRow&&r.team===myKey?'my-team-ladder-row':''}"><td class="ladder-pos">${r.position}</td><td>${teamIdentity(r.team,'sm')}${myRow&&r.team===myKey?'<span class="badge green ladder-me-badge">YOU</span>':''}</td><td>${r.played}</td><td><strong>${r.wins}</strong></td><td>${r.losses}</td><td>${r.draws}</td><td>${r.pf.toLocaleString('en-AU')}</td><td>${r.pa.toLocaleString('en-AU')}</td><td>${r.percentage.toFixed(1)}%</td><td><strong>${r.points}</strong></td><td>${formFor(r.team)}</td></tr>`).join('');
    const active=activeSeasonSetup(),mySummary=myRow?`<section class="card my-ladder-summary"><div>${teamIdentity(myKey,'sm')}<div><span class="eyebrow">Your ladder position</span><h2>${ordinal(myRow.position)}</h2></div></div><div class="my-ladder-summary-stats"><span><small>Record</small><strong>${myRow.wins}-${myRow.losses}${myRow.draws?`-${myRow.draws}`:''}</strong></span><span><small>Points</small><strong>${myRow.points}</strong></span><span><small>Percentage</small><strong>${Number(myRow.percentage||0).toFixed(1)}%</strong></span><span><small>Last 5</small>${formFor(myKey)}</span></div></section>`:'';
    main.innerHTML = `${pageHeader(`${currentSeason()} season`,'Ladder',personalised?`Your live franchise ladder through Round ${personalisedCurrentRound()}, using completed results only.`:active?'Calculated only from rounds the Commissioner has finalised. This ladder is also the source for the mid-season draft order.':'Calculated from the 2026 workbook regular season. Finals are shown separately.')}${mySummary}
      <div class="card ladder-card"><div class="table-wrap" style="border:0;border-radius:0"><table class="data-table"><caption>${currentSeason()} regular-season ladder</caption><thead><tr><th>#</th><th>Team</th><th>P</th><th>W</th><th>L</th><th>D</th><th>PF</th><th>PA</th><th>%</th><th>Pts</th><th>Last 5</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <section class="card card-pad" style="margin-top:16px"><div class="notice"><strong>Draft link:</strong> when the Mid-Season Draft is activated, this ladder is snapshotted in reverse order. Later ladder changes do not change that draft order.</div></section>
      ${(()=>{const regular=Number(activeSeasonSetup()?.pegsRegularRounds||20),finals=personalised&&personalisedCurrentRound()<=regular?[]:effectiveFinals();return finals.length?`<section class="card card-pad ladder-finals" style="margin-top:16px"><div class="section-title"><h2>${currentSeason()} finals</h2></div>${ladderFinalsHtml(finals)}</section>`:'';})()}`;
  }

  // Mirrors the server's pegs_draft_team_can_pick: can this team legally take
  // anyone left in the pool?
  function cutOffCopyOf(p,q){
    const a=nameParts(p.player),b=nameParts(q.player),c=normalizeAflCode(p.club);
    return a.surname.length===1&&b.surname.startsWith(a.surname+' ')&&Boolean(c)&&c===normalizeAflCode(q.club)&&nicknameEquivalent(a.first,b.first);
  }
  // The pool without cut-off copies of players in the pool or on a PEGS list.
  function withoutCutOffCopies(pool){
    const suspects=pool.filter(p=>nameParts(p.player).surname.length===1);if(!suspects.length)return pool;
    const others=[...pool,...Object.values(effectiveRosters()).flat()],drop=new Set(suspects.filter(p=>others.some(q=>q!==p&&cutOffCopyOf(p,q))));
    return drop.size?pool.filter(p=>!drop.has(p)):pool;
  }
  function rosteredNameMatcher(rosters=effectiveRosters()){
    const exact=new Set(),bySurname=new Map();
    for(const p of Object.values(rosters).flat()){const n=nameParts(p.player);exact.add(canonicalPlayerName(p.player));if(n.surnameCompact){if(!bySurname.has(n.surnameCompact))bySurname.set(n.surnameCompact,[]);bySurname.get(n.surnameCompact).push({first:n.first,club:normalizeAflCode(p.club)});}}
    return {has(name,club=''){if(exact.has(canonicalPlayerName(name)))return true;const n=nameParts(name),c=normalizeAflCode(club);return (bySurname.get(n.surnameCompact)||[]).some(r=>nicknameEquivalent(r.first,n.first)&&(!r.club||!c||r.club===c));}};
  }
  function draftTeamCanPick(teamKey,state=getDraftState()){
    const terms=draftTerms(state),rows=effectiveRosters()[teamKey]||[],x=rosterSummary(rows);
    const rostered=rosteredNameMatcher();
    const pool=frozenDraftPlayers().filter(p=>Number(p.price||0)>0&&!rostered.has(p.player,p.club));
    if(terms.contract==='Rookie')return (x.counts.rookie||0)<3&&(x.counts.interchange||0)<3&&pool.some(p=>Number(p.price)<=D.rules.rookieContractCap-x.caps.rookie);
    if((x.counts.main||0)>=28)return false;
    return pool.some(p=>String(p.position||'').toUpperCase().split('/').some(pos=>{const max=Number(D.rules.positionMax[pos]||0),price=Number(p.price);
      if(!max||(x.counts.mainPositions?.[pos]||0)>=max||x.caps.main+price>D.rules.mainContractCap)return false;
      return ((x.counts.field||0)<D.rules.maxFieldPlayers&&(x.counts[pos]||0)<max&&x.caps.field+price<=D.rules.fieldCap)||(x.counts.interchange||0)<3;}));
  }
  let draftSkipAsked='';
  async function maybeSkipUnableDraftPicks(force=false){
    const state=getDraftState();if(!state.active||!backendConfigured())return;
    const key=`${state.sessionId}|${state.currentPick}`;if(!force&&draftSkipAsked===key)return;
    const team_=currentDraftTeam(state);if(!force&&(!team_||draftTeamCanPick(team_,state)))return;
    draftSkipAsked=key;
    try{const result=await backendFetch('/rest/v1/rpc/pegs_draft_skip_unable',{method:'POST',body:JSON.stringify({p_session_id:state.sessionId||''})});
      if(result?.changed){if(result.draft_state)localStorage.setItem(DRAFT_STATE_KEY,JSON.stringify(result.draft_state));if(result.versions)setStateVersions(result.versions);await syncFromServer().catch(()=>{});render();}
    }catch(_){}
  }
  let draftPosFilter=new Set(),draftSort='avg-desc';
  function getSeasonAverages(){try{return JSON.parse(localStorage.getItem(SEASON_AVERAGES_KEY)||'null')||{};}catch(_){return {};}}
  // The average shown for a pool player: last season's for the Pre-Season and
  // Rookie drafts, this season's (from the Mid-Season list) for the Mid-Season draft.
  function draftAverageSeason(state=getDraftState()){const t=draftTerms(state);return t.type==='Mid-Season'?t.season:t.season-1;}
  function draftAverageFor(p,state=getDraftState()){
    const t=draftTerms(state);
    if(t.type==='Mid-Season')return {avg:Number(p.average||0)||null,games:p.gamesPlayed==null?null:Number(p.gamesPlayed)};
    const saved=getSeasonAverages()[String(t.season-1)],list=saved?.players?.[canonicalPlayerName(p.player)];
    if(!Array.isArray(list)||!list.length)return {avg:null,games:null};
    const club=normalizeAflCode(p.club)||String(p.club||'').toUpperCase(),hit=list.find(x=>x.club===club)||(list.length===1?list[0]:null);
    return hit?{avg:Number(hit.avg||0)||null,games:hit.games==null?null:Number(hit.games)}:{avg:null,games:null};
  }
  // Exact SuperCoach positions in the pool, in field order (DEF, MID, RUC, FWD;
  // single positions before their dual-position versions).
  function draftPositionOptions(){
    const rank=x=>['DEF','MID','RUC','FWD'].indexOf(x),key=pos=>pos.split('/').map(x=>{const r=rank(x);return r<0?9:r;});
    return [...new Set(frozenDraftPlayers().map(p=>String(p.position||'').toUpperCase()).filter(Boolean))].sort((a,b)=>{const x=key(a),y=key(b);return x[0]-y[0]||x.length-y.length||(x[1]??0)-(y[1]??0)||a.localeCompare(b);});
  }
  function availablePlayersAll() {
    const q=draftSearch.trim().toLowerCase(),pool=frozenDraftPlayers(),state=getDraftState();
    const rostered=rosteredNameMatcher();
    const rows=pool.filter(p=>!rostered.has(p.player,p.club)&&(!q||String(p.player).toLowerCase().includes(q)||String(p.club).toLowerCase().includes(q)||String(p.position).toLowerCase().includes(q)))
      .filter(p=>!draftPosFilter.size||draftPosFilter.has(String(p.position||'').toUpperCase()))
      .map(p=>({...p,_avg:draftAverageFor(p,state)}));
    const price=p=>Number(p.price||p.startPrice||0),avg=p=>p._avg.avg==null?-1:p._avg.avg;
    const sorters={'avg-desc':(a,b)=>avg(b)-avg(a)||price(b)-price(a),'avg-asc':(a,b)=>(avg(a)<0?1e9:avg(a))-(avg(b)<0?1e9:avg(b)),'price-desc':(a,b)=>price(b)-price(a),'price-asc':(a,b)=>price(a)-price(b),'name':(a,b)=>String(a.player).localeCompare(String(b.player))};
    return rows.sort(sorters[draftSort]||sorters['avg-desc']);
  }
  function availablePlayers(){return availablePlayersAll();}
  function draftPoolOptionHtml(p,active=getDraftState().active){
    const a=p._avg||draftAverageFor(p),label=draftAverageSeason();
    return `<button class="player-option ${draftSelection===p.player?'selected':''}" data-action="select-draft-player" data-player="${esc(p.player)}"><span><strong>${esc(p.player)}</strong><small>${esc(p.position)} · ${esc(p.club)} · ${a.avg==null?`no ${label} avg`:`${label} avg ${a.avg.toFixed(1)}${a.games!=null?` (${a.games} games)`:''}`}</small></span><span class="money"><strong>${money(p.price||p.startPrice)}</strong><small>${active?'frozen':'price'}</small></span></button>`;
  }
  function draftPoolListHtml(){
    const rows=availablePlayersAll();
    return `${rows.length?`<p class="draft-pool-more" aria-live="polite">${rows.length} available player${rows.length===1?'':'s'}</p>`:''}${rows.map(p=>draftPoolOptionHtml(p)).join('')||'<div class="empty">No available players match.</div>'}`;
  }
  function draftPoolControlsHtml(){
    const o=draftPositionOptions(),label=draftAverageSeason(),t=draftTerms(),savedMissing=t.type!=='Mid-Season'&&!getSeasonAverages()[String(label)];
    const sopt=(v,text)=>`<option value="${v}" ${draftSort===v?'selected':''}>${esc(text)}</option>`;
    for(const x of [...draftPosFilter])if(!o.includes(x))draftPosFilter.delete(x);
    return `<div class="draft-pool-controls"><div class="field-group draft-pos-group" role="group" aria-labelledby="draft-pos-label"><span class="field-label" id="draft-pos-label">Position <small>(choose any)</small></span><div class="draft-pos-chips" id="draft-pos-chips"><button type="button" class="draft-pos-chip" data-draft-pos="" aria-pressed="${draftPosFilter.size?'false':'true'}">All</button>${o.map(x=>`<button type="button" class="draft-pos-chip" data-draft-pos="${esc(x)}" aria-pressed="${draftPosFilter.has(x)?'true':'false'}">${esc(x)}</button>`).join('')}</div></div><div class="field-group"><label for="draft-sort">Sort by</label><select class="select" id="draft-sort">${sopt('avg-desc',`${label} average: high to low`)}${sopt('avg-asc',`${label} average: low to high`)}${sopt('price-desc','Price: high to low')}${sopt('price-asc','Price: low to high')}${sopt('name','Name: A to Z')}</select></div></div>${savedMissing?`<p class="draft-pool-note">${label} averages haven't been saved, so they aren't shown. The Commissioner can save them from Roster windows.</p>`:''}`;
  }

  function draftTerms(state=getDraftState()){
    const type=normalizedDraftType(state?.type||'Pre-Season'),season=Number(state?.season||draftSeasonFor(type)||currentSeason());
    if(type==='Rookie Draft')return {type,season,contract:'Rookie',status:'Interchange',contractEnd:season+1,title:'Rookie contract · Interchange',detail:`Joins your Interchange on a Rookie contract for the ${season} season.`};
    if(type==='Mid-Season')return {type,season,contract:'Main',status:'Field',contractEnd:season+3,title:'Main contract · 2.5 seasons',detail:`Joins your Main contract list for the rest of ${season}, plus ${season+1} and ${season+2}.`};
    return {type,season,contract:'Main',status:'Field',contractEnd:season+3,title:'Main contract · 3 seasons',detail:`Joins your Main contract list for ${season}, ${season+1} and ${season+2}.`};
  }
  function draftPlacement(teamKey,price,pos,terms=draftTerms()){
    if(terms.contract==='Rookie')return 'Interchange';
    const t=effectiveTeam(teamKey),fieldRows=(effectiveRosters()[teamKey]||[]).filter(r=>String(r.status).toLowerCase()==='field');
    const fp=fieldPositionCounts([...fieldRows,{player:'',position:pos,status:'Field'}]),fits=Object.entries(D.rules.positionMax).every(([p,m])=>(fp[p]||0)<=m);
    return (t.counts.field||0)<D.rules.maxFieldPlayers&&validPegsPosition(pos)&&fits&&Number(t.caps.field||0)+Number(price||0)<=D.rules.fieldCap?'Field':'Interchange';
  }
  function validateDraft(teamKey, player, contract, status, fixedPosition='') {
    const terms=draftTerms(),isRookieDraft=terms.type==='Rookie Draft';
    const price=Number(player?.price||player?.startPrice||0),pos=isRookieDraft?positionChoices(player?.position).join('/'):String(fixedPosition||String(player?.position||'').split('/')[0]).toUpperCase();
    const checks=[];if(!player)return checks;
    const placement=draftPlacement(teamKey,price,pos,terms);
    const rostered=rosteredNameMatcher();
    const validPositions=String(player?.position||'').toUpperCase().split('/').filter(Boolean);
    checks.push({label:'Player is currently unrostered',pass:!rostered.has(player.player,player.club),detail:player.player});
    checks.push({label:'Frozen draft price available',pass:price>0,detail:money(price)});
    checks.push(isRookieDraft?{label:'Rookie positions (all kept)',pass:Boolean(pos),detail:pos||'No PEGS position'}:{label:'PEGS contract position',pass:Boolean(pos)&&validPositions.includes(pos),detail:pos||'Choose position'});
    const after=effectiveRosters({type:'Drafted',status:'CONFIRMED',team:teamKey,player:player.player,position:pos,contract:terms.contract,listStatus:placement,salary:price,contractEnd:terms.contractEnd})[teamKey]||[],x=rosterSummary(after);
    if(isRookieDraft){
      checks.push({label:'Rookie contract cap',pass:x.caps.rookie<=D.rules.rookieContractCap,detail:`${compactMoney(x.caps.rookie)} / ${compactMoney(D.rules.rookieContractCap)}`});
      checks.push({label:'Rookie List (Interchange) size',pass:(x.counts.interchange||0)<=3&&(x.counts.rookie||0)<=3,detail:`${x.counts.interchange||0} / 3`});
    }else{
      const max=Number(D.rules.positionMax[pos]||0),onMain=Number(x.counts.mainPositions?.[pos]||0);
      checks.push({label:'Main contract cap',pass:x.caps.main<=D.rules.mainContractCap,detail:`${compactMoney(x.caps.main)} / ${compactMoney(D.rules.mainContractCap)}`});
      checks.push({label:'Main contract list size',pass:(x.counts.main||0)<=28,detail:`${x.counts.main||0} / 28`});
      if(pos)checks.push({label:`${pos} limit (Main list)`,pass:onMain<=max,detail:`${onMain} / ${max||'-'}`});
      checks.push(placement==='Field'?{label:'List placement',pass:true,detail:'Field'}:{label:'List placement',pass:(x.counts.interchange||0)<=3,detail:`Interchange on a Main contract (a swap is using the Field spot) · ${x.counts.interchange||0} / 3`});
    }
    // Anything else the pick would break.
    if(checks.every(c=>c.pass)&&!rosterIsLegal(after))checks.push({label:'Other list rules',pass:false,detail:plannerIssueList(after).join(' · ')||'Breaks a list rule'});
    return checks;
  }

  function draftOrder(state=getDraftState()) {
    const order=Array.isArray(state.order)?state.order.filter(k=>teamMap[k]):[];
    return order.length?order:D.teams.map(t=>t.key);
  }
  function currentDraftTeam(state=getDraftState()) {
    const order=draftOrder(state);
    const idx=Math.max(0,Number(state.currentIndex||0));
    return order[idx] || '';
  }
  function draftSecondsRemaining(state=getDraftState()) {
    if(!state.active) return 0;
    const started=new Date(state.pickStartedAt||state.updatedAt||state.startedAt||Date.now()).getTime();
    const timer=Math.max(1,Number(state.timerSeconds||180));
    return Math.max(0,Math.ceil((started+timer*1000-Date.now())/1000));
  }
  function draftIsOvertime(state=getDraftState()){ return Boolean(state.active)&&draftSecondsRemaining(state)<=0; }
  function clockText(seconds){const m=Math.floor(seconds/60),s=seconds%60;return `${m}:${String(s).padStart(2,'0')}`;}
  function draftClockText(state=getDraftState()){const rem=draftSecondsRemaining(state);return draftIsOvertime(state)?`OVERTIME · ${clockText(rem)}`:clockText(rem);}
  function nextDraftTeam(state=getDraftState()){const order=draftOrder(state),idx=Math.max(0,Number(state.currentIndex||0));return order[idx+1]||'';}
  function advanceDraftLocal(reason='SUBMITTED') {
    const state=getDraftState(); if(!state.active)return state;
    const order=draftOrder(state),idx=Number(state.currentIndex||0),next=idx+1;
    const value={...state,currentIndex:next,currentPick:Number(state.currentPick||idx+1)+1,pickStartedAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
    if(next>=order.length){value.active=false;value.endedAt=new Date().toISOString();}
    saveDraftState(value); return value;
  }
  function pushDraftPickBackLocal(){
    const state=getDraftState();
    if(!state.active)return {state,changed:false,reason:'Draft is closed.'};
    if(!draftIsOvertime(state))return {state,changed:false,reason:'The current pick is still inside its 3-minute clock.'};
    const order=draftOrder(state),idx=Math.max(0,Number(state.currentIndex||0)),next=idx+1;
    if(next>=order.length)return {state,changed:false,reason:'There is no later pick to promote.'};
    const currentPick=Number(state.currentPick||idx+1),lateTeam=order[idx]||'',promotedTeam=order[next]||'',newOrder=[...order];
    [newOrder[idx],newOrder[next]]=[newOrder[next],newOrder[idx]];
    const picks=Array.isArray(state.picks)?state.picks.map(rec=>({...rec})):[];
    const a=picks.find(rec=>Number(rec.pick)===currentPick),b=picks.find(rec=>Number(rec.pick)===currentPick+1);
    if(a&&b){const owner=a.owner;a.owner=b.owner;b.owner=owner;}
    const reorders=[...(state.reorders||[]),{pick:currentPick,pushedTo:currentPick+1,lateTeam,promotedTeam,timestamp:new Date().toISOString(),reason:'COMMISSIONER OVERTIME PUSH'}];
    const now=new Date().toISOString(),value={...state,order:newOrder,picks,pickStartedAt:now,updatedAt:now,reorders};
    saveDraftState(value);
    return {state:value,changed:true,lateTeam,promotedTeam,pick:currentPick};
  }
  function updateDraftClockUI(){
    const state=getDraftState(),rem=draftSecondsRemaining(state),overtime=draftIsOvertime(state),label=overtime?`OVERTIME · ${clockText(rem)}`:clockText(rem);
    const publicClock=document.getElementById('draft-countdown'); if(publicClock){publicClock.textContent=label;publicClock.classList?.toggle?.('overtime-clock',overtime);}
    const adminClock=document.getElementById('admin-draft-countdown'); if(adminClock){adminClock.textContent=label;adminClock.classList?.toggle?.('overtime-clock',overtime);}
    const publicBadge=document.getElementById('draft-clock-badge'); if(publicBadge){publicBadge.textContent=overtime?'OVERTIME':'3 MIN CLOCK';publicBadge.classList?.toggle?.('amber',overtime);}
    const adminBadge=document.getElementById('admin-draft-clock-badge'); if(adminBadge){adminBadge.textContent=overtime?'OVERTIME':'3 MIN CLOCK';adminBadge.classList?.toggle?.('amber',overtime);}
    const notice=document.getElementById('draft-overtime-notice'); if(notice)notice.style.display=overtime?'block':'none';
    const adminNotice=document.getElementById('admin-draft-overtime-notice'); if(adminNotice)adminNotice.style.display=overtime?'block':'none';
    const push=document.getElementById('push-draft-back'); if(push)push.disabled=!(overtime&&Boolean(nextDraftTeam(state)));
  }
  function startDraftTicker(){
    clearInterval(draftTicker);
    const tick=()=>updateDraftClockUI();
    tick(); draftTicker=setInterval(tick,1000);
  }

  function renderDraft() {
    const ds=getDraftState(),currentTeam=currentDraftTeam(ds),currentPick=Number(ds.currentPick||1),currentPickRec=Array.isArray(ds.picks)?ds.picks.find(p=>Number(p.pick)===currentPick):null;
    const selected=draftSelection?draftPlayerByName(draftSelection):null,results=availablePlayers(),liveDraftActions=getCommissionerActions().filter(a=>a.type==='Drafted'&&a.status==='CONFIRMED');
    const reversedDraftPicks=new Set(Object.keys(getTransactionReversals()).map(k=>LEGACY_TRANSACTION_META[k]).filter(m=>m?.type==='Drafted'&&m.pick).map(m=>`${m.pick}|${m.team}|${canonicalPlayerName(m.players?.[0]||'')}`));
    const draftSource=[...D.draft.filter(d=>!reversedDraftPicks.has(`${Number(d.pick||0)}|${d.team}|${canonicalPlayerName(d.player)}`)),...liveDraftActions.map(a=>({pick:a.pick,team:a.team,player:a.player,position:a.position,club:a.club,salary:a.salary,type:a.phase||''}))];
    for(const x of (Array.isArray(ds.passes)?ds.passes:[]))draftSource.push({pick:Number(x.pick),team:x.team,passed:true,auto:Boolean(x.auto)});
    if(ds.active)setTimeout(()=>void maybeSkipUnableDraftPicks(),0);
    const draftRows=draftSource.sort((a,b)=>(a.pick||0)-(b.pick||0)).map(d=>d.passed?`<div class="draft-pick draft-pass"><span class="pick-no">${d.pick}</span>${figurehead(d.team,'sm')}<span class="draft-player"><strong>${d.auto?'Passed automatically':'Passed'}</strong><small>${esc(team(d.team).name)}${d.auto?' · no legal pick (list, positions or cap)':''}</small></span><span class="money">–</span></div>`:`<div class="draft-pick"><span class="pick-no">${d.pick}</span>${draftPickPhoto(d)}<span class="draft-player"><strong>${esc(d.player)}</strong><small>${esc(d.position)} - ${esc(d.club)} - ${esc(team(d.team).name)}</small></span><span class="money">${money(d.salary)}</span></div>`).join('');
    const myTurn=ds.active&&teamLoggedIn()&&loggedTeamKey()===currentTeam;
    const draftSub=ds.active?`${Number(ds.season||draftSeasonFor(ds.type))} ${esc(ds.type||'Draft')} · Pick <strong>${currentPick}</strong> · ${team(currentTeam).name} (${team(currentTeam).owner}) · <strong id="draft-countdown" class="${draftIsOvertime(ds)?'overtime-clock':''}">${draftClockText(ds)}</strong>${currentPickRec&&currentPickRec.originalOwner!==currentPickRec.owner?` · <span class="muted-copy">slot originally ${esc(team(currentPickRec.originalOwner).owner)}</span>`:''}`:'The Commissioner starts the Pre-Season, Rookie and Mid-Season drafts at the correct Roster Cycle stage.';
    const accessNotice=!ds.active?'Draft selections are closed.':!teamLoggedIn()?'<strong>Team Login required.</strong> Sign in as the coach whose franchise is on the clock to submit a pick.':myTurn?`<strong>Your pick is live.</strong> ${esc(team(currentTeam).name)} can submit the current selection.`:`<strong>Watching draft.</strong> You are signed in as ${esc(team(loggedTeamKey()).owner)}; only ${esc(team(currentTeam).owner)} can submit Pick ${currentPick}.`;
    const myDraftPhase=teamLoggedIn()?(ds.active?normalizedDraftType(ds.type):dashboardDraftPhase()):'',myDraftPicks=teamLoggedIn()?ownedDraftPicks(loggedTeamKey(),myDraftPhase,{excludePending:false}):[],myDraftAssets=teamLoggedIn()?`<section class="card my-draft-assets"><div>${teamIdentity(loggedTeamKey(),'sm')}<div><span class="eyebrow">Your draft assets · ${esc(myDraftPhase)}</span><h2>${myDraftPicks.length} pick${myDraftPicks.length===1?'':'s'} owned</h2></div></div><div class="my-draft-pick-row">${myDraftPicks.length?myDraftPicks.slice(0,12).map(p=>`<span><b>Pick ${p.pick}</b><small>R${p.round}${p.originalOwner!==p.owner?` · from ${esc(team(p.originalOwner).owner)}`:''}</small></span>`).join(''):'<span class="muted-copy">No picks currently owned in this draft.</span>'}</div></section>`:'';
    main.innerHTML=`${pageHeader('Draft centre',`${currentSeason()} Draft Room`,'Only the logged-in franchise on the clock can submit a player. Current prices are frozen when the Commissioner starts the draft.')}${myDraftAssets}
      <section class="card draft-status-card ${ds.active?'live-draft-card':''}"><div><span class="eyebrow">Draft status</span><h2>${ds.active?'LIVE - '+esc(ds.type||'Draft'):'Draft closed'}</h2><p>${draftSub}</p>${ds.active?`<div style="margin-top:12px">${teamIdentity(currentTeam,'sm')}</div>`:''}</div><span id="draft-clock-badge" class="badge ${ds.active?(draftIsOvertime(ds)?'amber':'red'):'neutral'}">${ds.active?(draftIsOvertime(ds)?'OVERTIME':'3 MIN CLOCK'):'CLOSED'}</span></section>
      ${ds.active?`<div class="notice ${myTurn?'':'warning-notice'}" style="margin-bottom:14px">${accessNotice}</div>`:''}
      ${ds.active?`<div id="draft-overtime-notice" class="notice danger" style="display:${draftIsOvertime(ds)?'block':'none'};margin-bottom:14px"><strong>Clock expired — ${esc(team(currentTeam).name)} remains on the clock.</strong> Nothing advances automatically. The Commissioner may push the overdue pick back one slot.</div>`:''}
            <section class="draft-layout"><article class="card draft-board" tabindex="0" role="region" aria-label="Draft history"><div class="section-title" style="padding:18px 18px 0"><div><span class="eyebrow">Completed</span><h2>Draft history</h2></div><span class="badge neutral">${draftSource.length} recorded picks</span></div>${draftRows}</article>
      <article class="card draft-sim"><span class="eyebrow">${ds.active?'Current selection':'Player explorer'}</span><h2>${ds.active?`${esc(team(currentTeam).name)} is on the clock`:'Draft selections are closed'}</h2><p class="muted-copy">${ds.active?'The available pool is the frozen pre-draft AFL/SuperCoach snapshot less players already on a PEGS list.':'You can inspect the most recently loaded player pool.'}</p>
      <div class="field-group"><label for="draft-search">Find available player</label><input class="search-input" id="draft-search" value="${esc(draftSearch)}" placeholder="Search player, club or position"></div>${draftPoolControlsHtml()}
      <div class="draft-search-results" id="draft-search-results">${draftPoolListHtml()}</div>
      <div class="form-grid draft-terms-grid" style="margin-top:14px">${(()=>{const terms=draftTerms(ds);return `<div class="field-group"><span class="field-label" id="draft-terms-label">Contract terms</span><div class="draft-terms" role="group" aria-labelledby="draft-terms-label"><span class="eyebrow">${esc(terms.type==='Rookie Draft'?'Rookie Draft':terms.type+' Draft')}</span><strong>${esc(terms.title)}</strong><small>${esc(terms.detail)} Expires before the ${terms.contractEnd} season.</small></div></div>`;})()}${draftTerms(ds).type==='Rookie Draft'?`<div class="field-group"><span class="field-label">Positions</span><input type="hidden" id="draft-fixed-position" value="${selected?esc(positionChoices(selected.position).join('/')):''}"><div class="draft-rookie-positions">${selected?esc(positionChoices(selected.position).join('/')||'-'):'Select player first'}</div><small class="field-help">A Rookie keeps all his SuperCoach positions. You'll nominate one only if you elevate him.</small></div>`:`<div class="field-group"><label for="draft-fixed-position">PEGS position for contract</label><select class="select" id="draft-fixed-position" ${selected?'':'disabled'}>${selected?String(selected.position||'').split('/').map(pos=>`<option value="${esc(pos)}">${esc(pos)}</option>`).join(''):'<option>Select player first</option>'}</select></div>`}</div>
      ${myTurn&&!draftTeamCanPick(currentTeam,ds)?`<div class="notice amber"><strong>You have no legal pick.</strong> Your list, open positions or cap room leave no player you can take, so this pick will be passed automatically.</div>`:''}${myTurn?`<div class="draft-pass-row"><button class="secondary-button" id="pass-draft-pick" type="button">Pass this pick</button><small>No player you want, or no room on your list? Pass and the draft moves to the next pick.</small></div>`:''}<div id="draft-check-output">${selected?draftCheckOutput(currentTeam,selected,draftTerms(ds).contract,draftTerms(ds).status,myTurn,false,String(selected.position||'').split('/')[0]):'<div class="notice" style="margin-top:16px">Select an available player to run the salary-cap, list-size and positional checks.</div>'}</div></article></section>`;
    startDraftTicker();
  }

  function applyDirectDraftPickLocal(state,key,pick,p,contract,status,fixedPosition){
    const season=Number(state.season||draftSeasonFor(state.type)),draftType=normalizedDraftType(state.type),contractEnd=draftType==='Rookie Draft'?season+1:season+3,action={type:'Drafted',status:'CONFIRMED',phase:draftType,draftSeason:season,sessionId:state.sessionId||'',pick,team:key,player:p.player,position:fixedPosition,club:p.club||'',contract,listStatus:status,salary:Number(p.price||p.startPrice||0),contractEnd,timestamp:new Date().toISOString(),detail:`${draftType} pick ${pick}: ${p.player} (${fixedPosition}) · ${money(p.price||p.startPrice||0)}`};
    addCommissionerAction(action);const next=advanceDraftLocal('SELECTED');
    if(!next.active){const dt=normalizedDraftType(state.type);if(dt==='Pre-Season')setRosterCyclePhase('ROOKIE_DRAFT',{season,reason:'preseason_draft_complete'});else if(dt==='Rookie Draft'){captureScoringSnapshot('Pre-Season',1,season);setRosterCyclePhase('ROSTERS_LOCKED',{season,reason:'rookie_draft_complete'});}else if(dt==='Mid-Season'){const from=nextUnfinalizedScoringRound();captureScoringSnapshot('Mid-Season',from,season);setRosterCyclePhase('POST_MIDSEASON_LOCKED',{season,reason:'midseason_draft_complete'});}}
    return action;
  }

  async function handleDraftPass(btn){
    const state=getDraftState(),key=currentDraftTeam(state),pick=Number(state.currentPick||1);
    if(!state.active){toast('The draft is closed.');render();return;}
    if(!teamLoggedIn()||loggedTeamKey()!==key){toast(`It is ${team(key).owner}'s pick.`);return;}
    // Two taps, so a pass is never an accident.
    if(btn&&btn.dataset.armed!=='1'){btn.dataset.armed='1';btn.textContent=`Tap again to pass pick ${pick}`;setTimeout(()=>{if(btn.isConnected){btn.dataset.armed='';btn.textContent='Pass this pick';}},5000);return;}
    try{
      if(backendConfigured()){
        const result=await backendFetch('/rest/v1/rpc/pegs_pass_draft_pick',{method:'POST',body:JSON.stringify({p_pick:pick,p_session_id:state.sessionId||''})});
        if(result?.draft_state)localStorage.setItem(DRAFT_STATE_KEY,JSON.stringify(result.draft_state));
        if(result?.versions)setStateVersions(result.versions);
        await syncFromServer().catch(()=>{});void flushNotifications(true);
      }else{
        saveDraftState({...state,passes:[...(Array.isArray(state.passes)?state.passes:[]),{pick,team:key,at:new Date().toISOString()}]});
        const next=advanceDraftLocal('PASSED'),season=Number(state.season||draftSeasonFor(state.type)),dt=normalizedDraftType(state.type);
        if(!next.active){if(dt==='Pre-Season')setRosterCyclePhase('ROOKIE_DRAFT',{season,reason:'preseason_draft_complete'});else if(dt==='Rookie Draft'){captureScoringSnapshot('Pre-Season',1,season);setRosterCyclePhase('ROSTERS_LOCKED',{season,reason:'rookie_draft_complete'});}else{captureScoringSnapshot('Mid-Season',nextUnfinalizedScoringRound(),season);setRosterCyclePhase('POST_MIDSEASON_LOCKED',{season,reason:'midseason_draft_complete'});}}
      }
      draftSelection=null;toast(`Pick ${pick} passed.`);render();
    }catch(e){toast(e.message||'Could not pass the pick.');}
  }
  async function handleDraftProposalSubmission() {
    const state=getDraftState(),key=currentDraftTeam(state),pick=Number(state.currentPick||1),p=draftSelection?draftPlayerByName(draftSelection):null;
    if(!state.active){toast('The draft is closed.');render();return;}
    if(!teamLoggedIn()){toast('Team Login required to draft.');return;}
    if(loggedTeamKey()!==key){toast(`It is ${team(key).owner}'s pick.`);return;}
    const terms=draftTerms(state),contract=terms.contract,fixedPosition=document.getElementById('draft-fixed-position')?.value||String(p?.position||'').split('/')[0],status=draftPlacement(key,Number(p?.price||p?.startPrice||0),String(fixedPosition||'').toUpperCase(),terms);
    const checks=validateDraft(key,p,contract,status,fixedPosition);if(!p||!checks.length||!checks.every(c=>c.pass)){toast('That selection is blocked by the league rules.');return;}
    try{
      if(backendConfigured()){
        const result=await backendFetch('/rest/v1/rpc/pegs_submit_draft_pick_direct',{method:'POST',body:JSON.stringify({p_pick:pick,p_player:p.player,p_position:fixedPosition,p_contract:contract,p_list_status:status,p_session_id:state.sessionId||''})});
        if(result?.draft_state)localStorage.setItem(DRAFT_STATE_KEY,JSON.stringify(result.draft_state));
        if(result?.versions)setStateVersions(result.versions);
        await syncFromServer().catch(()=>{});void flushNotifications(true);
      }else applyDirectDraftPickLocal(state,key,pick,p,contract,status,fixedPosition);
      draftSelection=null;toast(`Pick ${pick} confirmed. ${p.player} has been added to ${team(key).name}.`);render();
    }catch(e){toast(e.message||'Could not complete the draft pick.');}
  }

  function ladderFinalsHtml(finals){
    const num=v=>v===null||v===undefined||v===''||!Number.isFinite(Number(v))?null:Number(v);
    const side=(key,score,state,align)=>`<div class="lf-side ${align}${state?' '+state:''}">${key?teamIdentity(key,'sm'):'<div class="lf-tbc">To be confirmed</div>'}<span class="lf-score">${score===null?'–':score}${state==='won'?'<span class="screen-reader-only"> (winner)</span>':''}</span></div>`;
    return `<div class="lf-list">${finals.map(f=>{
      const label=String(f.label||roundLabel(f.round)||'Final'),h=num(f.homeScore),a=num(f.awayScore),done=Boolean(f.home&&f.away&&h!==null&&a!==null&&h!==a),hw=done&&h>a,aw=done&&a>h,grand=/grand/i.test(label);
      return `<article class="lf-card${grand?' is-grand':''}"><div class="lf-stage"><span>${esc(label)}</span>${Number(f.round)?`<small>Round ${Number(f.round)}</small>`:''}${grand&&done?`<em class="lf-premier">Premiers · ${esc(team(hw?f.home:f.away).name)}</em>`:''}</div>${side(f.home,h,hw?'won':aw?'lost':'','home')}<span class="lf-vs" aria-hidden="true">v</span>${side(f.away,a,aw?'won':hw?'lost':'','away')}</article>`;
    }).join('')}</div>`;
  }

  function draftCheckOutput(teamKey,player,contract,status,canSubmit=false,alreadyPending=false,fixedPosition='') {
    const checks=validateDraft(teamKey,player,contract,status,fixedPosition),pass=checks.length&&checks.every(c=>c.pass),buttonText=canSubmit?'Confirm draft pick':'Only team on clock can submit';
    return `<div class="draft-check"><div class="section-title"><h3>${esc(player.player)} - ${esc(player.position)}</h3><span class="badge ${pass?'green':'red'}">${pass?'Selection legal':'Selection blocked'}</span></div><div class="notice"><strong>Draft salary:</strong> ${money(player.price||player.startPrice)} — frozen from the current-price player pool captured before this draft. Valid selections are confirmed immediately; Commissioner approval is not required.</div>${checks.map(c=>`<div class="rule-check"><span>${esc(c.label)}</span><span class="${c.pass?'check-pass':'check-fail'}">${c.pass?'PASS':'FAIL'} - ${esc(c.detail)}</span></div>`).join('')}<div class="button-row"><button class="primary-button" id="submit-draft-proposal" ${pass&&canSubmit?'':'disabled'}>${buttonText}</button></div></div>`;
  }

  function modernTransactionRecord(action){return {timestamp:action.timestamp,type:action.type,team:action.team||action.teamA,detail:action.detail||'',status:action.status,_source:'modern',_action:action,_txKey:modernTransactionKey(action)};}
  function legacyTransactionRecord(x){return {...x,_source:'legacy',_txKey:legacyTransactionKey(x),_meta:LEGACY_TRANSACTION_META[legacyTransactionKey(x)]||null};}
  function transactionRecords(){return [...getCommissionerActions().filter(x=>x.status==='CONFIRMED').map(modernTransactionRecord),...visibleLegacyTransactions().map(legacyTransactionRecord)].sort((a,b)=>String(b.timestamp||'').localeCompare(String(a.timestamp||'')));}
  function transactionPlayers(x){
    if(x._source==='legacy')return [...new Set((x._meta?.players||[]).map(canonicalPlayerName).filter(Boolean))];
    const a=x._action||{},names=[];if(a.type==='Trade'){for(const m of a.moves||[])names.push(m.player);for(const v of Object.values(a.conditionalDelists||{}))names.push(...(v||[]));}else if(a.type==='Rookie swap'){const l=swapLegs(a);names.push(...l.ins.map(x=>x.player),...l.outs);}else if(['Rookie elevation','Renewal','Drafted'].includes(a.type))names.push(a.player);else if(a.type==='List reset')names.push(...(a.toField||[]),...(a.toInterchange||[]));else if(a.type==='Delisted')names.push(...(a.players||[a.player]));return [...new Set(names.map(canonicalPlayerName).filter(Boolean))];
  }
  function transactionPickRefs(x){
    if(x._source==='legacy'){
      const meta=x._meta||{},season=Number(String(x.timestamp||'').slice(0,4))||currentSeason(),phase=normalizedDraftType(meta.draftType||'Mid-Season');
      if(String(x.type)==='Trade')return [...new Set([...(meta.picksA||[]),...(meta.picksB||[])].map(n=>draftPickRef('Mid-Season',Number(n),season)).filter(Boolean))];
      if(String(x.type)==='Drafted'&&Number(meta.pick||0)>0)return [draftPickRef(phase,Number(meta.pick),season)];
      return [];
    }
    const a=x._action||{};
    if(String(x.type)==='Trade')return [...new Set(actionPickTransfers(a).map(v=>draftPickRef(v.type||a.phase,Number(v.pick||0),Number(v.season||draftSeasonFor(v.type||a.phase)))).filter(v=>!v.endsWith('|0')))];
    if(String(x.type)==='Drafted'&&Number(a.pick||0)>0)return [draftPickRef(a.phase||'Pre-Season',Number(a.pick),Number(a.draftSeason||a.season||draftSeasonFor(a.phase||'Pre-Season')))];
    return [];
  }
  function transactionDependency(x){
    const players=new Set(transactionPlayers(x)),pickRefs=new Set(transactionPickRefs(x)),ts=String(x.timestamp||'');
    const later=transactionRecords().filter(y=>y._txKey!==x._txKey&&String(y.timestamp||'')>ts);
    if(String(x.type)==='Drafted'){
      const a=x._action||{},phase=normalizedDraftType(a.phase||x._meta?.draftType||'');const dep=later.find(y=>String(y.type)==='Drafted'&&normalizedDraftType(y._action?.phase||y._meta?.draftType||'')===phase);if(dep)return dep;
    }
    const pickDep=later.find(y=>transactionPickRefs(y).some(ref=>pickRefs.has(ref)));if(pickDep)return pickDep;
    return later.find(y=>transactionPlayers(y).some(p=>players.has(p)))||null;
  }
  function transactionItem(x,allowReverse=false) {
    const typeClass='type-'+String(x.type).toLowerCase().replaceAll(' ','-'),canReverse=allowReverse&&commissionerLoggedIn(),open=canReverse&&reversingTransactionKey===x._txKey,dependency=open?transactionDependency(x):null;
    const reverse=`${canReverse?`<button class="secondary-button compact-button danger-button" data-reverse-transaction="${encodeURIComponent(x._txKey)}">Reverse</button>`:''}`;
    const confirmPanel=open?`<div class="transaction-reverse-confirm"><div class="notice danger"><strong>Permanent transaction reversal.</strong> Commissioner Mode is active. This removes the original transaction from Moves and reverses its roster effect. A separate Commissioner audit record and recovery backup are retained.</div>${dependency?`<div class="notice danger"><strong>Reverse a later dependent transaction first.</strong> ${esc(dependency.type)} · ${esc(dependency.detail)}</div>`:`<label class="destructive-confirm"><input type="checkbox" id="reverse-transaction-confirm"> <span>I confirm I want to reverse this transaction and delete the original transaction from Moves.</span></label><div class="button-row"><button class="primary-button danger-action" data-confirm-reverse-transaction="${encodeURIComponent(x._txKey)}">Confirm reversal & delete</button><button class="secondary-button" data-cancel-reverse-transaction>Cancel</button></div>`}</div>`:'';
    return `<div class="transaction-item-wrap"><div class="transaction-item">${figurehead(x.team,'sm')}<div class="transaction-body"><strong class="${typeClass}">${esc(x.type)} - ${esc(team(x.team).owner)}</strong><p>${esc(x.detail)}</p><time>${fmtDate(x.timestamp)}</time></div><div class="transaction-actions">${reverse}</div></div>${confirmPanel}</div>`;
  }

  async function reverseTransaction(key){
    if(!commissionerLoggedIn())throw new Error('Commissioner Mode is not active. Log in again.');
    const tx=transactionRecords().find(x=>x._txKey===key);if(!tx)throw new Error('That transaction no longer exists.');
    const dep=transactionDependency(tx);if(dep)throw new Error(`Reverse the later ${dep.type} transaction first: ${dep.detail}`);
    const action=tx._action||{};
    if(tx._source==='modern'&&action.type==='Drafted'){
      const state=getDraftState();
      if(!action.sessionId||state.sessionId!==action.sessionId||Number(state.currentPick||0)!==Number(action.pick||0)+1)throw new Error('A draft pick can only be reversed while it is the most recent pick from the current draft session. Reverse later draft activity first.');
    }
    if(!backendConfigured()){
      if(tx._source==='modern')localStorage.setItem(COMM_ACTIONS_KEY,JSON.stringify(getCommissionerActions().filter(a=>modernTransactionKey(a)!==key)));
      else{const all=getTransactionReversals();all[key]={deletedAt:new Date().toISOString(),type:tx.type,team:tx.team,detail:tx.detail,timestamp:tx.timestamp};saveTransactionReversals(all);}
      reversingTransactionKey='';return true;
    }
    if(tx._source==='modern'&&!action._id)throw new Error('That change is still being saved. Try again in a moment.');
    await officialChange({label:`Reversed: ${tx.type} · ${tx.detail}`,audit:'TRANSACTION_REVERSED',detail:{type:tx.type,team:tx.team,detail:tx.detail}},()=>{
      if(tx._source==='modern'){
        captureReversal(action._id,`Reversed from Moves: ${tx.detail}`);
        if(action.type==='Drafted'){
          const state=getDraftState(),now=new Date().toISOString(),reopened={...state,active:true,currentIndex:Math.max(0,Number(action.pick||1)-1),currentPick:Number(action.pick||1),pickStartedAt:now,endedAt:null,updatedAt:now};
          saveDraftState(reopened);
          const phase=normalizedDraftType(action.phase||state.type||'Pre-Season'),season=Number(action.draftSeason||state.season||rosterCycleState().season);
          if(phase==='Pre-Season')setRosterCyclePhase('PRESEASON_DRAFT',{season,reason:'draft_pick_reversed'});
          else if(phase==='Rookie Draft'){const all=getScoringSnapshots(),bucket={...(all[String(season)]||{})};delete bucket.preSeason;all[String(season)]=bucket;saveScoringSnapshots(all);setRosterCyclePhase('ROOKIE_DRAFT',{season,reason:'rookie_draft_pick_reversed'});}
          else{const all=getScoringSnapshots(),bucket={...(all[String(season)]||{})};delete bucket.midSeason;all[String(season)]=bucket;saveScoringSnapshots(all);setRosterCyclePhase('MIDSEASON_DRAFT',{season,reason:'midseason_draft_pick_reversed'});}
        }
      }else{
        const all=getTransactionReversals(),record={deletedAt:new Date().toISOString(),type:tx.type,team:tx.team,detail:tx.detail,timestamp:tx.timestamp};
        all[key]=record;saveTransactionReversals(all);captureLegacyReversal(key,record,'Reversed from Moves');
      }
    });
    reversingTransactionKey='';return true;
  }

  function proposalTypeLabel(p){
    return p.type==='TRADE'?'Trade proposal':p.type==='SWAP'?'Interchange Request':p.type==='DELIST'?'Delisting request':p.type==='ELEVATION'?'Rookie elevation':p.type==='RENEWAL'?'Contract renewal':'Draft selection';
  }
  function proposalSummary(p){
    const x=p.payload||{};
    if(p.type==='TRADE'){
      const a=x.assetsA||{players:[],picks:[]},b=x.assetsB||{players:[],picks:[]},da=x.conditionalDelistsA||[],db=x.conditionalDelistsB||[];
      const fmt=v=>[...(v.players||[]),...(v.picks||[]).map(n=>pickLabel(n,p.phase))].join(', ')||'No assets';
      const delistText=(names=[])=>names.length?` · conditional delist ${names.join(', ')}`:'';
      return `${team(p.proposerTeam).name} sends ${fmt(a)}${delistText(da)} · ${team(p.counterpartyTeam).name} sends ${fmt(b)}${delistText(db)}`;
    }
    if(p.type==='SWAP'){const l=swapPayloadLegs(x);return `${l.ins.map(i=>`${i.player}${i.position?` (${String(i.position).toUpperCase()})`:''}`).join(', ')} → Field · ${l.outs.join(', ')} → Interchange`;}
    if(p.type==='DELIST') return `${(x.players||[]).join(', ')||'No players selected'}`;
    if(p.type==='ELEVATION') return `${x.player||''}: Rookie → Main · ${x.position||''} · ${money(x.newSalary||0)}`;
    if(p.type==='RENEWAL') return `${x.player||''}: renew ${money(x.oldSalary||0)} → ${money(x.newSalary||0)} · ${x.oldPosition||''} → ${x.position||''} · next renewal before ${x.contractEnd||''}`;
    if(p.type==='DRAFT_PICK') return `Pick ${x.pick}: ${x.player||''} (${x.position||''})`;
    return '';
  }
  function proposalCards(items,commissioner=false){
    if(!items.length)return '<div class="empty">No proposals here.</div>';
    const tone=status=>['APPROVED'].includes(status)?'green':['REJECTED','DECLINED','CANCELLED'].includes(status)?'red':'amber';
    return items.map(p=>`<article class="proposal-card"><div class="proposal-card-head"><div>${teamIdentity(p.proposerTeam,'sm')}<span class="badge ${tone(p.status)}">${esc(String(p.status||'').replaceAll('_',' '))}</span></div><time>${fmtDate(p.createdAt)}</time></div><strong>${esc(proposalTypeLabel(p))}${p.phase?' · '+esc(p.phase):''}</strong><p>${esc(proposalSummary(p))}</p>${commissioner&&p.status==='AWAITING_COMMISSIONER'?`<div class="button-row"><button class="primary-button" data-proposal-approve="${esc(p.id)}">Approve</button><button class="secondary-button" data-proposal-reject="${esc(p.id)}">Reject</button></div>`:''}</article>`).join('');
  }

  function renderTransactions() {
    clearInteractionDraft();
    const logged=teamLoggedIn(),myTeam=loggedTeamKey(),params=new URLSearchParams(location.hash.split('?')[1]||''),allTx=transactionRecords(),types=['All',...new Set(allTx.map(x=>x.type))],selected=params.get('type')||'All',scope=logged?(params.get('scope')||transactionScope||'mine'):'all';
    transactionScope=scope==='all'?'all':'mine';
    const scopedTx=transactionScope==='mine'&&logged?allTx.filter(x=>transactionInvolvesTeam(x,myTeam)):allTx,rows=scopedTx.filter(x=>selected==='All'||x.type===selected).slice(0,250);
    const windows=getProposalWindows(),tradeOpen=Boolean(windows.trade.open),delistOpen=Boolean(windows.delist.open),elevationOpen=Boolean(windows.elevation?.open),tradePhase=windows.trade.phase||'Pre-Season',delistPhase=windows.delist.phase||'Pre-Season',elevationPhase=windows.elevation?.phase||'Pre-Season',elevationSeason=Number(windows.elevation?.season||elevationSeasonFor(elevationPhase)),elevationTerms=rookieElevationTerms(elevationPhase,elevationSeason),conditionalDelistOpen=tradeOpen&&delistOpen&&String(tradePhase)===String(delistPhase);
    const tradeStatus=tradeOpen?`<span class="badge green">OPEN · ${esc(tradePhase)}</span>`:'<span class="badge red">CLOSED</span>',delistStatus=delistOpen?`<span class="badge green">OPEN · ${esc(delistPhase)}</span>`:'<span class="badge red">CLOSED</span>',elevationStatus=elevationOpen?`<span class="badge green">OPEN · ${esc(elevationPhase)}</span>`:'<span class="badge red">CLOSED</span>';
    const pendingMine=logged?proposalCache.filter(p=>activeProposalStatus(p.status)&&(p.proposerTeam===myTeam||p.counterpartyTeam===myTeam)&&p.type!=='DRAFT_PICK'):[],incoming=logged?incomingTradeRequests():[];
    const sideWord=side=>side==='a'?'You send':'They send';
    const playerSlots=(side,key='')=>[1,2,3].map(i=>`<div class="field-group"><label for="proposal-player-${side}-${i}"><span class="visually-hidden">${sideWord(side)}: </span>Player ${i} (optional)</label><select class="select proposal-player" id="proposal-player-${side}-${i}" data-side="${side}" ${key&&tradeOpen?'':'disabled'}>${tradePlayerOptions(key,'No player')}</select></div>`).join('');
    const pickSlots=(side,key='',phase=tradePhase)=>[1,2,3].map(i=>`<div class="field-group"><label for="proposal-pick-${side}-${i}"><span class="visually-hidden">${sideWord(side)}: </span>Draft pick ${i} (optional)</label><select class="select proposal-pick" id="proposal-pick-${side}-${i}" data-side="${side}" ${key&&tradeOpen?'':'disabled'}>${pickOptions(key,phase,'No pick')}</select></div>`).join('');
    const conditionalDelistSlots=(side,key='')=>[1,2,3].map(i=>`<div class="field-group"><label for="proposal-delist-${side}-${i}"><span class="visually-hidden">${side==='a'?'Your team':'Their team'}: </span>Conditional delist ${i} (optional)</label><select class="select proposal-conditional-delist" id="proposal-delist-${side}-${i}" data-side="${side}" ${key&&conditionalDelistOpen?'':'disabled'}>${playerOptions(key,null,'No conditional delist')}</select></div>`).join('');
    const incomingCards=incoming.map(p=>{const x=p.payload||{},a=x.assetsA||{players:[],picks:[]},b=x.assetsB||{players:[],picks:[]},da=x.conditionalDelistsA||[],db=x.conditionalDelistsB||[],after=effectiveRosters(tradeActionFor(p.proposerTeam,p.counterpartyTeam,a,b,da,db)),legalNow=rosterIsLegal(after[p.proposerTeam]||[])&&rosterIsLegal(after[p.counterpartyTeam]||[]);return `<article class="proposal-card incoming-trade-card"><div class="proposal-card-head"><div>${teamIdentity(p.proposerTeam,'sm')}<span class="badge ${legalNow?'amber':'red'}">${legalNow?'YOUR DECISION':'NOW BLOCKED'}</span></div><time>${fmtDate(p.createdAt)}</time></div><strong>Trade request from ${esc(team(p.proposerTeam).owner)}</strong><p>${esc(proposalSummary(p))}</p>${(da.length||db.length)?'<div class="notice conditional-trade-note"><strong>Conditional delistings included.</strong> These players are removed only if you accept this trade and the Commissioner approves the whole transaction.</div>':''}${tradeVisualAssetsHtml(p.proposerTeam,p.counterpartyTeam,a,b,p.phase||'Pre-Season',da,db)}${tradeImpactHtml(p.proposerTeam,p.counterpartyTeam,a,b,da,db)}${legalNow?'':`<div class="notice danger"><strong>This trade cannot currently be accepted.</strong> One or both franchises would breach a salary, list or Field-position rule after all trade assets and conditional delistings are applied.</div>`}<div class="button-row"><button class="primary-button" data-trade-accept="${esc(p.id)}" ${legalNow?'':'disabled'}>${legalNow?'Accept whole trade & send to Commissioner':'Cannot accept'}</button><button class="secondary-button" data-trade-decline="${esc(p.id)}">Decline</button></div></article>`;}).join('');
    const elevationUsed=logged?rookieElevationsUsed(myTeam,elevationSeason,elevationPhase):0,elevationYear=elevationYearFor(elevationPhase,elevationSeason),pendingElevation=logged?proposalCache.some(p=>activeProposalStatus(p.status)&&p.type==='ELEVATION'&&p.proposerTeam===myTeam&&elevationYearFor(p.phase,Number(p.payload?.season||elevationSeason))===elevationYear):false;
    const rookieOptions=logged?`<option value="">Select rookie player</option>`+(effectiveRosters()[myTeam]||[]).filter(p=>String(p.contract).toLowerCase()==='rookie').sort((a,b)=>a.player.localeCompare(b.player)).map(p=>`<option value="${esc(p.player)}">${esc(p.player)} · ${esc(p.position)} · ${esc(p.status)} · ${money(p.salary)}</option>`).join(''):'';
    const teamTools=logged?`${incoming.length?`<section class="card card-pad incoming-trades"><div class="section-title"><div><span class="eyebrow">Action required</span><h2>Trade requests</h2></div><span class="badge amber">${incoming.length}</span></div><div class="proposal-list">${incomingCards}</div></section>`:''}
      <section class="proposal-grid"><article class="card card-pad"><div class="section-title"><div><span class="eyebrow">${esc(team(myTeam).owner)} proposes</span><h2>Trade proposal</h2></div>${tradeStatus}</div>
      ${tradeOpen?`<div class="notice"><strong>${esc(tradePhase)} trading is open.</strong> PEGS checks both franchises before allowing submission. The other coach must accept before the Commissioner sees it. Rookie-contract players can't be traded until they're elevated to a Main contract.${conditionalDelistOpen?' Because delisting is also open, this trade can include up to three conditional delistings for each franchise.':' Conditional trade delistings are available only while the roster window is open.'}</div>`:`<div class="notice danger"><strong>Trading is closed.</strong></div>`}<input type="hidden" id="proposal-phase" value="${esc(tradePhase)}"><input type="hidden" id="proposal-team-a" value="${esc(myTeam)}">
      <div class="form-grid" style="margin-top:14px"><div class="field-group"><label for="proposal-team-a-name">Your team</label><input class="search-input" id="proposal-team-a-name" value="${esc(team(myTeam).name)} (${esc(team(myTeam).owner)})" disabled></div><div class="field-group"><label for="proposal-team-b">Trade partner</label><select class="select" id="proposal-team-b" ${tradeOpen?'':'disabled'}><option value="">Select trade partner…</option>${D.teams.filter(t=>t.key!==myTeam).map(t=>`<option value="${t.key}">${esc(t.name)} (${esc(t.owner)})</option>`).join('')}</select></div><div id="proposal-pick-owner-note" class="field-help"></div></div>
      <div class="trade-sides"><div class="trade-side"><h3 id="proposal-side-a-title">${esc(team(myTeam).name)} sends</h3><div id="proposal-side-a-players">${playerSlots('a',myTeam)}</div><div id="proposal-side-a-picks">${pickSlots('a',myTeam)}</div>${conditionalDelistOpen?`<div class="conditional-delist-builder"><div class="conditional-delist-builder-head"><span class="eyebrow">Conditional on this trade</span><strong>Delist up to 3</strong></div><p>Only occurs if the complete trade is accepted and approved.</p><div id="proposal-side-a-delists">${conditionalDelistSlots('a',myTeam)}</div></div>`:''}</div><div class="trade-arrow">⇄</div><div class="trade-side"><h3 id="proposal-side-b-title">Trade partner sends</h3><div id="proposal-side-b-players">${playerSlots('b')}</div><div id="proposal-side-b-picks">${pickSlots('b')}</div>${conditionalDelistOpen?`<div class="conditional-delist-builder"><div class="conditional-delist-builder-head"><span class="eyebrow">Conditional on this trade</span><strong>Delist up to 3</strong></div><p>The other coach accepts these delistings as part of the whole trade.</p><div id="proposal-side-b-delists">${conditionalDelistSlots('b')}</div></div>`:''}</div></div>
      <div class="trade-visual-title"><div><span class="eyebrow">Visual proposal</span><h3>Complete trade package</h3></div><span>Players, picks and conditional delistings update live as you build the trade.</span></div><div id="proposal-trade-visual" class="trade-visual-shell"><div class="trade-visual-empty trade-visual-empty-wide">Choose a trade partner to open the visual trade board.</div></div>
      <div id="proposal-trade-validation" style="margin-top:14px"><div class="notice">Choose a trade partner and assets. PEGS will show both teams' before/after salary, list and field-position impact.</div></div><div class="button-row"><button class="primary-button" id="submit-trade-proposal" disabled>Send trade request</button></div></article>
      <div class="proposal-side-stack"><article class="card card-pad"><div class="section-title"><div><span class="eyebrow">My team</span><h2>Rookie elevation</h2></div>${elevationStatus}</div>${elevationOpen?`<div class="notice"><strong>${esc(elevationPhase)} rookie elevations are open for ${elevationSeason}.</strong> PEGS uses the confirmed ${esc(elevationPhase)} SuperCoach master-list price and eligible positions. An elevation creates a ${esc(elevationTerms.label)} Main contract; the Rookie salary and position never carry over. It takes effect as soon as you confirm it, with no Commissioner approval, and it can't be reversed.</div>`:`<div class="notice danger"><strong>Rookie elevations are closed.</strong></div>`}<div class="notice elevation-used-notice"><strong>Elevations used for ${elevationYear}:</strong> ${elevationUsed} / 1${pendingElevation?' · one request is already pending':''}. Each coach gets one elevation a year, either at mid-season or at the end of the year.</div><div class="form-grid"><div class="field-group"><label for="proposal-elevation-player">Rookie player</label><select class="select" id="proposal-elevation-player" ${elevationOpen&&elevationUsed<1&&!pendingElevation?'':'disabled'}>${rookieOptions}</select></div><div class="field-group"><label for="proposal-elevation-position">New Main contract position</label><select class="select" id="proposal-elevation-position" disabled><option value="">Select player first</option></select></div></div><div id="proposal-elevation-validation" style="margin-top:14px"><div class="notice">Select a Rookie contract player to load the confirmed SuperCoach master-list price and eligible positions for this roster window.</div></div><div class="button-row"><button class="primary-button" id="submit-elevation-proposal" disabled>Elevate this Rookie</button></div></article>
      <article class="card card-pad"><div class="section-title"><div><span class="eyebrow">My team</span><h2>Delist players</h2></div>${delistStatus}</div>${delistOpen?`<div class="notice"><strong>${esc(delistPhase)} delisting is open.</strong> Choose one or more players from your roster. A delisting takes effect as soon as you confirm it, with no Commissioner approval, and it can't be reversed.</div>`:`<div class="notice danger"><strong>Delisting is closed.</strong></div>`}<input type="hidden" id="proposal-delist-team" value="${esc(myTeam)}"><div id="proposal-delist-players" class="delist-player-grid"></div><div id="proposal-delist-validation" style="margin-top:12px"></div><div class="button-row"><button class="primary-button" id="submit-delist-proposal" disabled>Delist selected players</button></div></article></div></section>
      <section class="card card-pad" style="margin-top:16px"><div class="section-title"><div><span class="eyebrow">My requests</span><h2>Pending team actions</h2></div><span class="badge amber">${pendingMine.length}</span></div><div class="proposal-list">${proposalCards(pendingMine)}</div></section>`:`<section class="card card-pad team-login-required"><div class="section-title"><div><span class="eyebrow">Franchise controls</span><h2>Team Login required</h2></div><button class="primary-button" id="moves-open-team-login">Team Login</button></div><p>League moves remain publicly visible, but only the authenticated coach can propose trades, rookie elevations, delistings or submit draft picks for their franchise. Interchange Requests are available from the Teams page.</p></section>`;
    main.innerHTML=`${pageHeader('League moves','Moves & Trades','Team accounts control submissions. A trade must be legal for both teams, accepted by the other coach, then approved by the Commissioner.')}
      <section class="move-window-strip"><div><span>Trading</span>${tradeStatus}</div><div><span>Draft</span><span class="badge ${getDraftState().active?'green':'red'}">${getDraftState().active?'OPEN · '+esc(getDraftState().type||'Draft'):'CLOSED'}</span></div><div><span>Rookie elevation</span>${elevationStatus}</div><div><span>Delisting</span>${delistStatus}</div></section>${teamTools}
      <section style="margin-top:24px">${pageHeader('Audit trail',logged&&transactionScope==='mine'?'My Confirmed Transactions':'Confirmed Transactions',logged&&transactionScope==='mine'?`Confirmed league moves involving ${team(myTeam).name}. Switch to All League to inspect the full audit trail.`:'Only fully approved moves appear in the official transaction history.')}${logged?`<div class="transaction-scope-toolbar"><button class="tab-button ${transactionScope==='mine'?'active':''}" data-action="tx-scope" data-scope="mine">My Moves</button><button class="tab-button ${transactionScope==='all'?'active':''}" data-action="tx-scope" data-scope="all">All League</button></div>`:''}<div class="transaction-toolbar">${types.map(t=>`<button class="tab-button ${selected===t?'active':''}" data-action="tx-filter" data-type="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="card card-pad transaction-table"><div class="transaction-list">${rows.length?rows.map(x=>transactionItem(x,true)).join(''):`<div class="empty">No ${transactionScope==='mine'?'franchise ':''}transactions match this filter.</div>`}</div></div></section>`;
    document.getElementById('moves-open-team-login')?.addEventListener('click',()=>{void teamLoginUI();teamDialog.showModal();});document.getElementById('moves-team-logout')?.addEventListener('click',()=>{teamCredentialCache=[];clearBackendSession();proposalCache=[];toast('Team logged out.');enforceAccessAfterLogout('Team logged out. Log in to re-enter PEGS.');});
    document.querySelectorAll('[data-trade-accept]').forEach(btn=>btn.addEventListener('click',async()=>{try{await respondTrade(btn.dataset.tradeAccept,true);toast('Trade accepted and sent to the Commissioner.');renderTransactions();}catch(e){toast(e.message||'Trade could not be accepted.');}}));
    document.querySelectorAll('[data-trade-decline]').forEach(btn=>btn.addEventListener('click',async()=>{try{await respondTrade(btn.dataset.tradeDecline,false);toast('Trade declined.');renderTransactions();}catch(e){toast(e.message||'Trade could not be declined.');}}));
    document.querySelectorAll('[data-reverse-transaction]').forEach(btn=>btn.addEventListener('click',()=>{reversingTransactionKey=decodeURIComponent(btn.dataset.reverseTransaction||'');renderTransactions();}));
    document.querySelectorAll('[data-cancel-reverse-transaction]').forEach(btn=>btn.addEventListener('click',()=>{reversingTransactionKey='';renderTransactions();}));
    document.querySelectorAll('[data-confirm-reverse-transaction]').forEach(btn=>btn.addEventListener('click',async()=>{const confirmEl=document.getElementById('reverse-transaction-confirm');if(!confirmEl?.checked){toast('Tick the confirmation box before reversing the transaction.');return;}try{btn.disabled=true;await reverseTransaction(decodeURIComponent(btn.dataset.confirmReverseTransaction||''));toast('Transaction reversed and removed from Moves.');renderTransactions();}catch(e){btn.disabled=false;toast(e.message||'Transaction could not be reversed.');}}));
    if(!logged)return;
    const phase=document.getElementById('proposal-phase'),ta={value:myTeam},tb=document.getElementById('proposal-team-b'),tv=document.getElementById('proposal-trade-validation'),visual=document.getElementById('proposal-trade-visual'),submitTrade=document.getElementById('submit-trade-proposal'),ownerNote=document.getElementById('proposal-pick-owner-note');
    const sidePlayers=side=>[1,2,3].map(i=>document.getElementById(`proposal-player-${side}-${i}`)?.value||'').filter(Boolean),sidePicks=side=>[1,2,3].map(i=>document.getElementById(`proposal-pick-${side}-${i}`)?.value||'').filter(Boolean),sideConditionalDelists=side=>conditionalDelistOpen?[1,2,3].map(i=>document.getElementById(`proposal-delist-${side}-${i}`)?.value||'').filter(Boolean):[];
    const tradeValidation=()=>{
      if(!tradeOpen){tv.innerHTML='<div class="notice danger">Trading is closed.</div>';if(visual)visual.innerHTML='<div class="trade-visual-empty trade-visual-empty-wide">Trading is closed.</div>';submitTrade.disabled=true;return false;}
      const a=myTeam,b=tb.value,type=phase.value,pa=sidePlayers('a'),pb=sidePlayers('b'),pka=sidePicks('a'),pkb=sidePicks('b'),da=sideConditionalDelists('a'),db=sideConditionalDelists('b'),assetsA={players:pa,picks:pka},assetsB={players:pb,picks:pkb};
      if(visual)visual.innerHTML=tradeVisualAssetsHtml(a,b,assetsA,assetsB,type,da,db);
      if(!b){tv.innerHTML='<div class="notice">Choose a trade partner to calculate impact.</div>';submitTrade.disabled=true;return false;}
      const duplicate=pa.length!==new Set(pa).size||pb.length!==new Set(pb).size||pka.length!==new Set(pka).size||pkb.length!==new Set(pkb).size||da.length!==new Set(da).size||db.length!==new Set(db).size;
      const delistTradeConflict=da.some(name=>pa.includes(name))||db.some(name=>pb.includes(name));
      const current=effectiveRosters(),ownsConditionalDelists=da.every(name=>(current[a]||[]).some(r=>r.player===name))&&db.every(name=>(current[b]||[]).some(r=>r.player===name));
      const delistTermsValid=(da.length<=3&&db.length<=3&&(!da.length&&!db.length||conditionalDelistOpen));
      const action=tradeActionFor(a,b,assetsA,assetsB,da,db),after=effectiveRosters(action),legalA=rosterIsLegal(after[a]||[]),legalB=rosterIsLegal(after[b]||[]),ownA=picksOwnedBy(a,pka,type),ownB=picksOwnedBy(b,pkb,type),hasEach=(pa.length+pka.length)>0&&(pb.length+pkb.length)>0;
      const ok=!duplicate&&!delistTradeConflict&&delistTermsValid&&ownsConditionalDelists&&hasEach&&ownA&&ownB&&legalA&&legalB;
      const conditionalSummary=(da.length||db.length)?`<div class="notice conditional-trade-note"><strong>Conditional delistings:</strong> ${esc(team(a).name)} ${da.length?esc(da.join(', ')):'none'} · ${esc(team(b).name)} ${db.length?esc(db.join(', ')):'none'}. They occur only if the entire trade is accepted and Commissioner-approved.</div>`:(conditionalDelistOpen?'<div class="notice"><strong>Optional:</strong> both franchises may include up to three conditional delistings in this trade.</div>':'');
      tv.innerHTML=`<div class="trade-impact-intro"><strong>Live trade impact · before submission</strong><span>Recalculates the final roster after traded players, picks and conditional delistings are applied together.</span></div>${conditionalSummary}${tradeImpactHtml(a,b,assetsA,assetsB,da,db)}${duplicate?'<div class="notice danger">The same player, pick or conditional delisting cannot be selected twice on one side.</div>':''}${delistTradeConflict?'<div class="notice danger">A player cannot be both traded away and conditionally delisted by the same franchise.</div>':''}${!hasEach?'<div class="notice danger">Each team must send at least one player or draft pick. A conditional delisting is not a traded asset.</div>':''}${!ownA||!ownB?'<div class="notice danger">A selected draft pick is no longer owned by the offering team.</div>':''}${!ownsConditionalDelists?'<div class="notice danger">A conditional delisting player is no longer owned by that franchise.</div>':''}${!delistTermsValid?'<div class="notice danger">Conditional delistings require the roster window to be open and are limited to three per franchise.</div>':''}${!legalA?`<div class="notice danger"><strong>${esc(team(a).name)} cannot accommodate the complete transaction.</strong> Adjust trade assets or conditional delistings until every rule is green.</div>`:''}${!legalB?`<div class="notice danger"><strong>${esc(team(b).name)} cannot accommodate the complete transaction.</strong> The receiving coach could not legally accept these terms.</div>`:''}`;
      submitTrade.disabled=!ok;submitTrade.textContent=ok?`Send complete request to ${team(b).owner}`:'Trade blocked';return ok;
    };
    const bindTradeAssets=()=>document.querySelectorAll('.proposal-player,.proposal-pick,.proposal-conditional-delist').forEach(x=>{x.addEventListener('change',tradeValidation);x.addEventListener('input',tradeValidation);});
    const renderPartnerAssets=()=>{const b=tb.value,type=phase.value;document.getElementById('proposal-side-b-title').textContent=b?team(b).name+' sends':'Trade partner sends';document.getElementById('proposal-side-b-players').innerHTML=playerSlots('b',b);document.getElementById('proposal-side-b-picks').innerHTML=pickSlots('b',b,type);if(conditionalDelistOpen&&document.getElementById('proposal-side-b-delists'))document.getElementById('proposal-side-b-delists').innerHTML=conditionalDelistSlots('b',b);ownerNote.innerHTML=`<strong>${esc(team(myTeam).owner)}</strong> owns ${ownedDraftPicks(myTeam,type).map(p=>'Pick '+p.pick).join(', ')||'no available '+esc(type)+' picks'}.${conditionalDelistOpen?' Conditional delistings are part of this trade and do not execute separately.':''}`;bindTradeAssets();tradeValidation();};
    tb?.addEventListener('change',renderPartnerAssets);bindTradeAssets();tradeValidation();
    submitTrade?.addEventListener('click',async()=>{if(!tradeValidation()){toast('Fix the blocked trade before submitting.');return;}const b=tb.value,assetsA={players:sidePlayers('a'),picks:sidePicks('a')},assetsB={players:sidePlayers('b'),picks:sidePicks('b')},conditionalDelistsA=sideConditionalDelists('a'),conditionalDelistsB=sideConditionalDelists('b');try{await submitProposal({type:'TRADE',phase:phase.value,proposerTeam:myTeam,counterpartyTeam:b,payload:{assetsA,assetsB,conditionalDelistsA,conditionalDelistsB}});toast(`Trade request sent to ${team(b).owner}. Conditional delistings, if any, are locked to this trade.`);renderTransactions();}catch(e){toast(e.message||'Could not submit the trade.');}});
    const ep=document.getElementById('proposal-elevation-player'),epp=document.getElementById('proposal-elevation-position'),ev=document.getElementById('proposal-elevation-validation'),submitElevation=document.getElementById('submit-elevation-proposal');let elevationQuote=null;
    const validateElevation=()=>{const rows=effectiveRosters()[myTeam]||[],rec=rows.find(r=>r.player===ep?.value),pos=String(epp?.value||'').toUpperCase(),positions=(elevationQuote?.positions||[]).map(x=>String(x).toUpperCase()),used=rookieElevationsUsed(myTeam,elevationSeason,elevationPhase),pending=proposalCache.some(p=>activeProposalStatus(p.status)&&p.type==='ELEVATION'&&p.proposerTeam===myTeam&&elevationYearFor(p.phase,Number(p.payload?.season||elevationSeason))===elevationYearFor(elevationPhase,elevationSeason)),contractTerms=rookieElevationTerms(elevationPhase,elevationSeason),termsOk=Boolean(elevationOpen&&elevationQuote&&rec&&String(rec.contract).toLowerCase()==='rookie'&&Number(elevationQuote.price||0)>0&&positions.includes(pos)&&used<1&&!pending),action=termsOk?{type:'Rookie elevation',status:'CONFIRMED',team:myTeam,player:rec.player,newSalary:Number(elevationQuote.price),newPosition:pos,contractEnd:Number(elevationQuote.contractEnd||contractTerms.contractEnd),listStatus:contractTerms.listStatus}:null,before=effectiveRosters(),after=action?effectiveRosters(action):before,legal=Boolean(action&&rosterIsLegal(after[myTeam]||[])),ok=termsOk&&legal;
      if(!ep?.value){ev.innerHTML='<div class="notice">Select a Rookie contract player to load their confirmed SuperCoach price/position and calculate the salary/position impact.</div>';submitElevation.disabled=true;return false;}
      if(!elevationQuote){submitElevation.disabled=true;return false;}
      ev.innerHTML=`<div class="notice"><strong>Confirmed upgrade terms:</strong> ${money(elevationQuote.price)} · SuperCoach positions ${esc(positions.join('/')||'-')} · ${esc(contractTerms.label)} Main contract · expires before the ${Number(elevationQuote.contractEnd||contractTerms.contractEnd)} season.</div>${rosterImpactTeamHtml(myTeam,before[myTeam]||[],after[myTeam]||[],'After rookie elevation')}<div class="notice"><strong>Price source:</strong> the confirmed ${esc(elevationPhase)} SuperCoach master list — never the old Rookie-contract salary.</div><div class="notice"><strong>Elevation allowance:</strong> ${used} / 1 used for ${elevationYearFor(elevationPhase,elevationSeason)}.${pending?' A request is already pending.':''}</div>${!legal?'<div class="notice danger"><strong>Elevation blocked.</strong> The resulting roster would breach a salary, list or Field-position rule.</div>':''}`;submitElevation.disabled=!ok;return ok;};
    ep?.addEventListener('change',async()=>{elevationQuote=null;epp.innerHTML='<option value="">Loading confirmed SuperCoach terms…</option>';epp.disabled=true;submitElevation.disabled=true;if(!ep.value){validateElevation();return;}ev.innerHTML=`<div class="notice"><strong>Checking confirmed ${esc(elevationPhase)} SuperCoach list…</strong> Loading the frozen price and eligible positions for this roster window.</div>`;const requested=ep.value;try{const q=await fetchRookieElevationQuote(requested);if(ep.value!==requested)return;elevationQuote=q;epp.innerHTML=(q.positions||[]).map(pos=>`<option value="${esc(pos)}">${esc(pos)}</option>`).join('');epp.disabled=!(q.positions||[]).length;validateElevation();}catch(e){if(ep.value!==requested)return;ev.innerHTML=`<div class="notice danger"><strong>Elevation terms unavailable.</strong> ${esc(e.message||'Could not load the confirmed SuperCoach terms.')}</div>`;}});
    epp?.addEventListener('change',validateElevation);validateElevation();submitElevation?.addEventListener('click',async()=>{if(!validateElevation())return;const rec=(effectiveRosters()[myTeam]||[]).find(r=>r.player===ep.value),pos=String(epp.value||'').toUpperCase(),contractTerms=rookieElevationTerms(elevationPhase,elevationSeason);const year=elevationYearFor(elevationPhase,elevationSeason);
      const sure=await confirmIrreversible({title:`Elevate ${rec.player}?`,confirmLabel:`Yes, elevate ${rec.player}`,
        body:`<div class="notice danger"><strong>This can't be reversed, and it uses your only Rookie elevation for ${year}.</strong> ${esc(rec.player)} moves to a ${esc(contractTerms.label)} Main contract at ${money(elevationQuote.price||0)} as a ${esc(pos)}, straight away. There's no Commissioner approval and no undo, and you can't elevate another Rookie for ${year}.</div><p class="irreversible-question">Are you sure you want to elevate ${esc(rec.player)}?</p>`});
      if(!sure)return;submitElevation.disabled=true;
      try{await submitProposal({type:'ELEVATION',phase:elevationPhase,proposerTeam:myTeam,payload:{quoteId:elevationQuote.quoteId,player:rec.player,position:pos,season:Number(elevationQuote.season||elevationSeason),oldSalary:Number(rec.salary||0),oldPosition:rec.position||'',newSalary:Number(elevationQuote.price||0),contractEnd:Number(elevationQuote.contractEnd||contractTerms.contractEnd),contractTermYears:Number(elevationQuote.termYears||contractTerms.years),quoteSource:elevationQuote.source||`Confirmed ${elevationPhase} SuperCoach master list`,quoteExpiresAt:elevationQuote.expiresAt||''}});toast(`${rec.player} elevated to a ${contractTerms.label} Main contract.`);renderTransactions();}catch(e){submitElevation.disabled=false;toast(e.message||'Could not elevate this Rookie.');}});
    const dp=document.getElementById('proposal-delist-players'),dv=document.getElementById('proposal-delist-validation'),submitDelist=document.getElementById('submit-delist-proposal'),pendingNames=new Set(proposalCache.filter(p=>activeProposalStatus(p.status)&&p.type==='DELIST'&&p.proposerTeam===myTeam).flatMap(p=>p.payload?.players||[]));
    const roster=(effectiveRosters()[myTeam]||[]).slice().sort((a,b)=>String(a.position).localeCompare(String(b.position))||String(a.player).localeCompare(String(b.player)));dp.innerHTML=delistOpen?(roster.map(p=>`<label class="delist-check ${pendingNames.has(p.player)?'pending':''}"><input type="checkbox" class="proposal-delist-player" value="${esc(p.player)}" ${pendingNames.has(p.player)?'disabled':''}><span><strong>${esc(p.player)}</strong><small>${esc(p.position)} · ${esc(p.contract)} · ${esc(p.status)} · ${money(p.salary)}${pendingNames.has(p.player)?' · already pending':''}${(()=>{const h=requestsHolding(myTeam,[p.player])[0];return h?` · in ${esc(holdingLabel(h))}`:'';})()}</small></span></label>`).join('')||'<div class="empty">No players on this roster.</div>'):'<div class="empty">Delisting is closed.</div>';
    const selectedDelists=()=>[...document.querySelectorAll('.proposal-delist-player:checked')].map(x=>x.value),validateDelist=()=>{const chosen=selectedDelists(),owned=new Set(roster.map(p=>p.player)),holds=requestsHolding(myTeam,chosen),agreed=holds.filter(h=>h.type==='TRADE'&&h.status==='AWAITING_COMMISSIONER'),others=holds.filter(h=>!agreed.includes(h)),ok=delistOpen&&chosen.length>0&&chosen.every(x=>owned.has(x))&&!agreed.length;
      dv.innerHTML=!chosen.length?'<div class="notice">Select at least one player.</div>'
        :agreed.length?`<div class="notice danger"><strong>Can't delist yet.</strong> ${agreed.map(h=>`${esc(h.held.join(', '))} ${h.held.length===1?'is':'are'} in ${esc(holdingLabel(h))}, which is waiting for the Commissioner`).join('; ')}. Ask the Commissioner to reject that trade first.</div>`
        :`<div class="notice"><strong>${chosen.length} player${chosen.length===1?'':'s'} selected.</strong> They leave ${esc(team(myTeam).name)} as soon as you confirm. This can't be reversed.${others.length?` It also withdraws ${esc(others.map(holdingLabel).join(', '))}.`:''}</div>`;
      submitDelist.disabled=!ok;return ok;};document.querySelectorAll('.proposal-delist-player').forEach(x=>x.addEventListener('change',validateDelist));validateDelist();submitDelist?.addEventListener('click',async()=>{if(!validateDelist())return;const players=selectedDelists(),list=players.join(', '),many=players.length>1,holdsNow=requestsHolding(myTeam,players);
      const sure=await confirmIrreversible({title:`Delist ${many?`${players.length} players`:players[0]}?`,confirmLabel:many?`Yes, delist ${players.length} players`:`Yes, delist ${players[0]}`,
        body:`<div class="notice danger"><strong>This can't be reversed.</strong> ${esc(list)} ${many?'leave':'leaves'} ${esc(team(myTeam).name)} straight away. There's no Commissioner approval and no undo.</div>${holdsNow.length?`<div class="notice amber"><strong>This also ${holdsNow.length===1?'withdraws':'withdraws these'}:</strong><ul class="irreversible-withdraws">${holdsNow.map(h=>`<li>${esc(holdingLabel(h)).replace(/^./,c=>c.toUpperCase())} (${esc(h.held.join(', '))})${h.type==='TRADE'&&!h.iProposed?' – it will be declined':''}</li>`).join('')}</ul></div>`:''}<p class="irreversible-question">Are you sure you want to delist ${esc(list)}?</p>`});
      if(!sure)return;submitDelist.disabled=true;
      try{await submitProposal({type:'DELIST',phase:delistPhase,proposerTeam:myTeam,payload:{players,withdraw:holdsNow.map(h=>h.id)}});toast(`${list} delisted.${holdsNow.length?` Withdrawn: ${holdsNow.map(holdingLabel).join(', ')}.`:''}`);renderTransactions();}catch(e){submitDelist.disabled=false;toast(e.message||'Could not delist.');}});
  }

  function renderHistory() {
    const current=D.honours.find(h=>h.year===2026) || D.honours[D.honours.length-1];
    // The workbook contains duplicate legacy 2018/2019 honour rows. Prefer the
    // complete record (the one with a wooden-spoon entry), then keep one row per year.
    const byYear=new Map();
    [...D.honours].forEach(h=>{
      const year=Number(h.year||0),existing=byYear.get(year);
      if(!existing || (!existing.spoon && h.spoon)) byYear.set(year,h);
    });
    const history=[...byYear.values()].sort((a,b)=>b.year-a.year);
    main.innerHTML = `${pageHeader('Since 2018','League history','Premiers, runners-up and wooden spoons, season by season.')}
      <section class="history-hero is-single"><article class="card trophy-card"><div class="trophy-mark" aria-hidden="true">&#127942;</div><span class="eyebrow kicker">${esc(current?.year||'')} Premiers</span><h2>${esc(current?.premier||'')}</h2><p>${esc(current?.premierCoach||'')} - defeated ${esc(current?.runnerUp||'')} in the Grand Final.</p></article></section>
      <div class="honour-grid">${history.map(h=>`<article class="honour-item"><span class="eyebrow">${h.year}</span><strong>${esc(h.premier)}</strong><small>Premiers - ${esc(h.premierCoach)}</small><p style="margin:9px 0 0;font-size:12px"><b>Runner-up:</b> ${esc(h.runnerUp)}<br><b>Wooden spoon:</b> ${esc(h.spoon)}</p></article>`).join('')}</div>`;
  }

  async function commissionerUI() {
    if (backendConfigured() && !commissionerLoggedIn()) {
      commissionerContent.innerHTML=`<div class="commissioner-body commissioner-login"><div class="commissioner-lock">C</div><span class="eyebrow">Private administration</span><h3>Commissioner login</h3><p>Commissioner Mode is an additional permission layer. Any active Team Login remains signed in while Commissioner controls are enabled.</p><div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="comm-backend-email">Commissioner email</label><input class="search-input" id="comm-backend-email" type="email" autocomplete="username" value="${esc(CONFIG.commissionerEmail||'')}" placeholder="commissioner@example.com"></div><div class="field-group"><label for="comm-backend-password">Password</label><input class="search-input" id="comm-backend-password" type="password" autocomplete="current-password"></div></div><div class="button-row"><button class="primary-button" id="commissioner-backend-login">Login</button></div><div class="notice" style="margin-top:16px"><strong>Concurrent access:</strong> you can be signed into a franchise and have Commissioner Mode enabled at the same time. Disabling one does not log out the other.</div></div>`;
      const finish=async()=>{const entering=document.body.classList.contains('pegs-access-locked');sessionStorage.setItem(COMM_SESSION_KEY,'1');dismissDialog(commissionerDialog);updateSessionUI();toast('Commissioner Mode enabled.');if(window.PEGS_BOOT?.gateOnly){window.PEGS_BOOT.afterLogin();return;}void beginPostLoginSync().then(()=>syncServerAuthority()).catch(()=>{});if(entering)await completeSiteEntry({commissioner:true,mode:entryModeForLogin()});else render();};
      const login=async()=>{try{await commissionerBackendLogin(document.getElementById('comm-backend-email').value,document.getElementById('comm-backend-password').value);await finish();}catch(e){toast(e.message||'Login failed.');}};
      document.getElementById('commissioner-backend-login').addEventListener('click',login);
      document.getElementById('comm-backend-password').addEventListener('keydown',e=>{if(e.key==='Enter') login();});
      return;
    }
    if (backendConfigured() && commissionerLoggedIn()) { renderCommissionerControls(); return; }

    const savedHash=localStorage.getItem(COMM_PIN_KEY);
    if(!savedHash){
      commissionerContent.innerHTML=`<div class="commissioner-body commissioner-login"><div class="commissioner-lock">C</div><span class="eyebrow">Commissioner only</span><h3>Create Commissioner PIN</h3><p>Local preview Commissioner access can enter without a Team Login. Create one Commissioner PIN for this browser.</p><div class="notice"><strong>Preview mode:</strong> this PIN and changes stay in this browser. The included free hosted setup provides the same single Commissioner login across devices.</div><div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="comm-new-pin">New PIN</label><input class="search-input" id="comm-new-pin" type="password" minlength="4" autocomplete="new-password" placeholder="At least 4 characters"></div><div class="field-group"><label for="comm-new-pin2">Confirm PIN</label><input class="search-input" id="comm-new-pin2" type="password" minlength="4" autocomplete="new-password"></div></div><div class="button-row"><button class="primary-button" id="create-commissioner-pin">Create Commissioner login</button></div></div>`;
      document.getElementById('create-commissioner-pin').addEventListener('click',async()=>{const a=document.getElementById('comm-new-pin').value,b=document.getElementById('comm-new-pin2').value;if(a.length<4){toast('Use at least 4 characters.');return;}if(a!==b){toast('PINs do not match.');return;}const entering=document.body.classList.contains('pegs-access-locked');localStorage.setItem(COMM_PIN_KEY,await hashPin(a));sessionStorage.setItem(COMM_SESSION_KEY,'1');dismissDialog(commissionerDialog);updateSessionUI();toast('Commissioner Mode enabled.');if(entering)await completeSiteEntry({commissioner:true,mode:entryModeForLogin()});else render();});
      return;
    }
    if(!commissionerLoggedIn()){
      commissionerContent.innerHTML=`<div class="commissioner-body commissioner-login"><div class="commissioner-lock">C</div><span class="eyebrow">Private administration</span><h3>Commissioner login</h3><p>PEGS is login-gated. Use the Commissioner PIN to enter the site with administration access.</p><div class="field-group" style="margin-top:16px"><label for="comm-login-pin">Commissioner PIN</label><input class="search-input" id="comm-login-pin" type="password" autocomplete="current-password" placeholder="Enter PIN"></div><div class="button-row"><button class="primary-button" id="commissioner-login-button">Login</button></div></div>`;
      const login=async()=>{const hash=await hashPin(document.getElementById('comm-login-pin').value);if(hash!==savedHash){toast('Incorrect Commissioner PIN.');return;}const entering=document.body.classList.contains('pegs-access-locked');sessionStorage.setItem(COMM_SESSION_KEY,'1');dismissDialog(commissionerDialog);updateSessionUI();toast('Commissioner Mode enabled.');if(entering)await completeSiteEntry({commissioner:true,mode:entryModeForLogin()});else render();};
      document.getElementById('commissioner-login-button').addEventListener('click',login);
      document.getElementById('comm-login-pin').addEventListener('keydown',e=>{if(e.key==='Enter') login();});
      return;
    }
    renderCommissionerControls();
  }

  function commissionerTabs(){
    const waiting=proposalCache.filter(p=>p.status==='AWAITING_COMMISSIONER'&&p.type!=='DRAFT_PICK').length,missing=activeSeasonSetup()?missingScores().length:0;
    const groups=[['Every week',[['today','Today'],['scores','Rounds & scores'],['approvals','Requests',waiting]]],['Season',[['windows','Roster windows'],['draft','Draft'],['season','Season setup'],['finals','Finals']]],['Records',[['players','Players',missing],['activity','Activity'],['backups','Backups']]],['Setup',[['accounts','Teams & logins'],['figureheads','Figureheads']]]];
    const countWord={approvals:'waiting',players:'missing'},steps=seasonStepStates();
    groups.splice(0,groups.length,
      ['Overview',[['today','Today']]],
      [`${rosterCycleTargetSeason()} season`,[['season','Season setup'],['windows','Roster windows'],['draft','Draft'],['scores','Rounds & scores'],['finals','Finals'],['close','Season close']]],
      ['Every week',[['approvals','Requests',waiting],['players','Players',missing]]],
      ['Records',[['activity','Activity'],['backups','Backups']]],
      ['League',[['accounts','Teams & logins'],['figureheads','Figureheads']]]);
    const stepMark=id=>{const st=steps[id];if(!st)return '';return st==='done'?'<span class="cc-step done"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="visually-hidden"> (done)</span></span>':st==='now'?'<span class="cc-step now">Now<span class="visually-hidden"> – current step</span></span>':'';};
    const current=groups.flatMap(([g,tabs])=>tabs.map(t=>[g,...t])).find(t=>t[1]===commissionerTab)||['Every week','today','Today'];
    const nav=`<nav class="cc-nav" id="cc-nav" aria-label="Control Centre sections">${groups.map(([g,tabs],gi)=>`<div class="cc-nav-group"><h3 class="cc-nav-heading" id="cc-nav-h${gi}">${esc(g)}</h3><ul aria-labelledby="cc-nav-h${gi}">${tabs.map(([id,label,n])=>`<li><button type="button" class="cc-nav-item${commissionerTab===id?' active':''}" data-admin-tab="${id}"${commissionerTab===id?' aria-current="page"':''}>${ccIcon(id)}<span class="cc-nav-label">${esc(label)}</span>${n?`<span class="cc-count ${id==='players'?'red':'amber'}">${n}<span class="visually-hidden"> ${countWord[id]||''}</span></span>`:stepMark(id)}</button></li>`).join('')}</ul></div>`).join('')}
      <div class="cc-nav-foot"><div class="cc-account"><span class="cc-account-dot on" aria-hidden="true"></span><div><strong>Commissioner</strong><small>Signed in</small></div></div><button type="button" class="cc-logout" id="commissioner-logout">Log out</button></div></nav>`;
    const picker=`<button type="button" class="cc-section-picker" id="cc-section-picker" aria-controls="cc-nav" aria-expanded="false"><span class="cc-picker-icon">${ccIcon(current[1])}</span><span class="cc-picker-text"><small>${esc(current[0])}</small><strong>${esc(current[2])}</strong></span><svg class="cc-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="visually-hidden"> – change section</span></button>`;
    return {nav,picker,label:current[2]};
  }
  // Simple line icons for the Control Centre sections.
  function ccIcon(id){
    const p={
      today:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="12" cy="14.5" r="1.6" fill="currentColor" stroke="none"/>',
      scores:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
      approvals:'<path d="M3.5 13.5l2.7-7.4A2 2 0 0 1 8.1 4.8h7.8a2 2 0 0 1 1.9 1.3l2.7 7.4V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5"/>',
      windows:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
      draft:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 5.5h1.5V9M4 9h3M4 15.5c0-.8.7-1.5 1.5-1.5S7 14.7 7 15.5c0 1.2-3 1.6-3 3.5h3"/>',
      season:'<path d="M5 21V4M5 4h11l-1.8 4L16 12H5"/>',
      finals:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
      players:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3a6.5 6.5 0 0 1 3.5 5.7"/>',
      activity:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
      backups:'<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6M4.5 11.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6"/>',
      accounts:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16.5 6.5l2.5 2.5M14.5 8.5l2 2"/>',
      figureheads:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M20.5 16l-5-5L6 19.5"/>',
      close:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5"/>'
    }[id]||'<circle cx="12" cy="12" r="8"/>';
    return `<svg class="cc-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  }

  function teamOptions(selected=''){return D.teams.map(t=>`<option value="${t.key}" ${t.key===selected?'selected':''}>${esc(t.name)} (${esc(t.owner)})</option>`).join('');}
  function rookieTradeProblem(teamKey,names){
    const rows=effectiveRosters()[teamKey]||[];
    const r=(names||[]).map(n=>rows.find(p=>p.player===n)).find(p=>p&&String(p.contract||'').toLowerCase()==='rookie');
    return r?`${r.player} is on a Rookie contract. Rookies can be traded only after they're elevated to a Main contract.`:'';
  }
  // Players a coach can trade: Main contracts. Rookies are listed, greyed out.
  function tradePlayerOptions(teamKey,blank='No player'){
    const rows=(effectiveRosters()[teamKey]||[]).slice().sort((a,b)=>a.player.localeCompare(b.player)),isRookie=p=>String(p.contract||'').toLowerCase()==='rookie';
    return `<option value="">${blank}</option>`+rows.filter(p=>!isRookie(p)).map(p=>`<option value="${esc(p.player)}">${esc(p.player)} · ${esc(p.position)} · ${money(p.salary)}</option>`).join('')
      +rows.filter(isRookie).map(p=>`<option value="${esc(p.player)}" disabled>${esc(p.player)} · Rookie contract (elevate to trade)</option>`).join('');
  }
  function playerOptions(teamKey,status=null,blank='No player'){const rows=(effectiveRosters()[teamKey]||[]).filter(p=>!status||p.status===status);return `<option value="">${blank}</option>`+rows.sort((a,b)=>a.player.localeCompare(b.player)).map(p=>`<option value="${esc(p.player)}">${esc(p.player)} · ${esc(p.position)} · ${money(p.salary)}</option>`).join('');}
  function capReadout(teamKey,rosters=effectiveRosters()){
    const rows=rosters[teamKey]||[],x=rosterSummary(rows),legal=rosterIsLegal(rows);
    return `<div class="admin-readout"><strong>${esc(team(teamKey).name)}</strong><span class="badge ${legal?'green':'red'}">${legal?'LEGAL':'BLOCKED'}</span><small>Main ${compactMoney(x.caps.main)} / ${compactMoney(D.rules.mainContractCap)} · Field ${compactMoney(x.caps.field)} / ${compactMoney(D.rules.fieldCap)} · Rookie ${compactMoney(x.caps.rookie)} / ${compactMoney(D.rules.rookieContractCap)} · Field ${x.counts.field}/${D.rules.maxFieldPlayers}</small></div>`;
  }
  function normalizedDraftType(value){
    const raw=String(value||'').trim().toLowerCase();
    if(raw.startsWith('mid'))return 'Mid-Season';
    if(raw.startsWith('rook'))return 'Rookie Draft';
    return 'Pre-Season';
  }
  function draftPoolPhase(type){return normalizedDraftType(type)==='Rookie Draft'?'Pre-Season':normalizedDraftType(type);}
  function draftSeasonFor(type){
    const normalized=normalizedDraftType(type),cycle=rosterCycleState(),base=currentSeason();
    return ['Pre-Season','Rookie Draft'].includes(normalized)?Number(cycle?.season||base+(activeSeasonSetup()?0:1)):Number(activeSeasonSetup()?.season||base);
  }
  function draftRoundsFor(type){ return DRAFT_ROUNDS[normalizedDraftType(type)] || 3; }
  function midSeasonDraftReadiness(){
    const setup=activeSeasonSetup();
    if(!setup)return {ready:false,afterRound:null,reason:'Activate the season before starting the Mid-Season Draft.'};
    const afterRound=midSeasonDraftRound(setup.midSeasonDraftAfterRound,setup.pegsRegularRounds),closed=Boolean(roundFinalized(afterRound)),cycle=rosterCycleState(),windowClosed=Number(cycle.season)===Number(setup.season)&&cycle.phase==='MIDSEASON_DRAFT';
    if(!closed)return {ready:false,afterRound,reason:`The Mid-Season roster break opens after Round ${afterRound} is formally closed.`};
    if(!windowClosed)return {ready:false,afterRound,reason:`Round ${afterRound} is closed. Close the Mid-Season Roster Window before starting the draft.`};
    return {ready:true,afterRound,reason:`Round ${afterRound} is closed and the roster window is complete. The Mid-Season Draft is ready.`};
  }
  function draftLifecycleReadiness(type){
    const normalized=normalizedDraftType(type),cycle=rosterCycleState(),season=draftSeasonFor(normalized),required=normalized==='Pre-Season'?'PRESEASON_DRAFT':normalized==='Rookie Draft'?'ROOKIE_DRAFT':'MIDSEASON_DRAFT';
    if(Number(cycle.season)!==Number(season))return {ready:false,reason:`Roster Cycle is currently configured for ${cycle.season}, not ${season}.`};
    if(cycle.phase!==required){
      const reason=normalized==='Pre-Season'?'Close the Preseason Roster Window before starting the Pre-Season Draft.':normalized==='Rookie Draft'?'Complete the Pre-Season Draft first. The Rookie Draft follows immediately afterwards.':'Close the Mid-Season Roster Window before starting the Mid-Season Draft.';
      return {ready:false,reason};
    }
    if(normalized==='Mid-Season')return midSeasonDraftReadiness();
    if(normalized==='Rookie Draft')return {ready:true,reason:'The Pre-Season Draft is complete. The Rookie Draft is now ready in the same draft order.'};
    return {ready:true,reason:'The Preseason Roster Window is closed. The Pre-Season Draft is ready.'};
  }
  function reverseLadderOrder(){
    return [...effectiveLadder()].sort((a,b)=>Number(b.position||0)-Number(a.position||0)).map(r=>r.team).filter(k=>teamMap[k]);
  }
  function finalsAdjustedDraftOrder(){
    const ladder=[...effectiveLadder()].sort((a,b)=>Number(a.position||0)-Number(b.position||0)).map(r=>r.team).filter(k=>teamMap[k]);
    for(const t of D.teams||[])if(!ladder.includes(t.key))ladder.push(t.key);
    const finals=effectiveFinals().filter(f=>f.home&&f.away);
    const winnerOf=f=>{if(!f)return null;if(f.winner)return f.winner;const h=Number(f.homeScore),a=Number(f.awayScore);return Number.isFinite(h)&&Number.isFinite(a)&&h!==a?(h>a?f.home:f.away):null;};
    const loserOf=f=>{const w=winnerOf(f);return w?(w===f.home?f.away:f.home):null;};
    const find=(re,i)=>finals.find(f=>re.test(String(f.label||'')))||finals[i];
    const ef=find(/elimination/i,1),pf=find(/preliminary/i,2),gf=find(/grand/i,3);
    const knockedOut=[loserOf(ef),loserOf(pf),loserOf(gf),winnerOf(gf)].filter(Boolean);
    const finalists=new Set([...finals.flatMap(f=>[f.home,f.away]),...knockedOut]);
    const nonFinalists=ladder.filter(k=>!finalists.has(k)).reverse(),undecided=ladder.filter(k=>finalists.has(k)&&!knockedOut.includes(k)).reverse();
    return [...nonFinalists,...undecided,...knockedOut];
  }
  // A stored order is kept when it was built this way, or once that draft has begun.
  function storedPreSeasonOrder(setup){
    if(!setup||String(setup.status||'').toUpperCase()==='COMPLETE'||!setup.preSeasonDraftOrder?.length)return null;
    const ds=getDraftState(),season=Number(setup.season),started=getCommissionerActions().some(a=>a.type==='Drafted'&&a.status==='CONFIRMED'&&normalizedDraftType(a.phase)==='Pre-Season'&&Number(a.draftSeason||a.season)===season)||(normalizedDraftType(ds.type||'')==='Pre-Season'&&Number(ds.season)===season&&Boolean(ds.active||ds.endedAt));
    return setup.preSeasonDraftOrderBasis==='FINALS'||started?setup.preSeasonDraftOrder.filter(k=>teamMap[k]):null;
  }
  function preSeasonDraftOrder(){return storedPreSeasonOrder(getSeasonSetup())||finalsAdjustedDraftOrder();}
  // Tell the server who originally owns each pick (picks already traded are kept).
  async function rebaseDraftPicks(types){
    if(!backendConfigured())return null;
    const picks=types.flatMap(t=>draftPickLedger(t)).map(p=>({id:p.id,type:p.type,season:p.season,pick:p.pick,round:p.round,originalOwner:p.originalOwner}));
    return commissionerRpc('pegs_set_pick_base',{p_picks:picks});
  }
  function draftLadderOrder(type){ return ['Pre-Season','Rookie Draft'].includes(normalizedDraftType(type))?preSeasonDraftOrder():reverseLadderOrder(); }
  function draftPickRef(type,pick,season=draftSeasonFor(type)){
    return `${Number(season)}|${normalizedDraftType(type)}|${Number(pick)}`;
  }
  function decodePickRef(ref,fallbackType='Pre-Season'){
    if(ref && typeof ref==='object'){
      const type=normalizedDraftType(ref.type||fallbackType),season=Number(ref.season||draftSeasonFor(type)),pick=Number(ref.pick||0);
      return {id:ref.id||draftPickRef(type,pick,season),type,season,pick,round:Number(ref.round||0),slot:Number(ref.slot||0),originalOwner:ref.originalOwner||'',owner:ref.owner||''};
    }
    const raw=String(ref??'').trim(),parts=raw.split('|');
    if(parts.length>=3 && Number.isFinite(Number(parts[0])) && Number.isFinite(Number(parts[2]))){
      const type=normalizedDraftType(parts[1]); return {id:draftPickRef(type,Number(parts[2]),Number(parts[0])),type,season:Number(parts[0]),pick:Number(parts[2])};
    }
    const pick=Number(raw); const type=normalizedDraftType(fallbackType); return {id:draftPickRef(type,pick),type,season:draftSeasonFor(type),pick};
  }
  function draftBasePicks(type,ladderOrder=null){
    type=normalizedDraftType(type); const season=draftSeasonFor(type),base=(ladderOrder&&ladderOrder.length?ladderOrder:draftLadderOrder(type)).filter(k=>teamMap[k]);
    const rounds=draftRoundsFor(type),out=[]; let pick=1;
    for(let round=1;round<=rounds;round++) for(let slot=0;slot<base.length;slot++,pick++) out.push({id:draftPickRef(type,pick,season),type,season,pick,round,slot:slot+1,originalOwner:base[slot],owner:base[slot]});
    return out;
  }
  function actionPickTransfers(action){
    if(Array.isArray(action?.pickTransfers)) return action.pickTransfers.map(x=>({...decodePickRef(x.id||x.ref||x.pick, x.type||action.phase),from:x.from||'',to:x.to||'',type:normalizedDraftType(x.type||action.phase),season:Number(x.season||draftSeasonFor(x.type||action.phase))}));
    const phase=normalizedDraftType(action?.phase),season=draftSeasonFor(phase),picks=action?.picks||{},out=[];
    if(action?.teamA&&action?.teamB){
      for(const ref of picks[action.teamA]||[]){const x=decodePickRef(ref,phase);out.push({...x,type:phase,season:x.season||season,from:action.teamA,to:action.teamB});}
      for(const ref of picks[action.teamB]||[]){const x=decodePickRef(ref,phase);out.push({...x,type:phase,season:x.season||season,from:action.teamB,to:action.teamA});}
    }
    return out;
  }
  function draftPickLedger(type,options={}){
    type=normalizedDraftType(type); const season=Number(options.season||draftSeasonFor(type));
    const picks=draftBasePicks(type,options.ladderOrder).map(p=>({...p,season,id:draftPickRef(type,p.pick,season)}));
    const trades=getCommissionerActions().filter(a=>a.type==='Trade'&&a.status==='CONFIRMED').slice().sort((a,b)=>String(a.timestamp||'').localeCompare(String(b.timestamp||'')));
    for(const tr of trades){
      for(const x of actionPickTransfers(tr)){
        if(normalizedDraftType(x.type)!==type||Number(x.season||season)!==season) continue;
        const rec=picks.find(p=>p.id===x.id||p.pick===Number(x.pick));
        if(rec&&rec.owner===x.from) rec.owner=x.to;
      }
    }
    return picks;
  }
  function pendingPickRefs(teamKey,type){
    type=normalizedDraftType(type); const refs=new Set();
    for(const p of proposalCache.filter(x=>activeProposalStatus(x.status)&&x.type==='TRADE'&&normalizedDraftType(x.phase)===type)){
      const assets=p.payload||{};
      const side=p.proposerTeam===teamKey?assets.assetsA:p.counterpartyTeam===teamKey?assets.assetsB:null;
      for(const ref of side?.picks||[]) refs.add(decodePickRef(ref,type).id);
    }
    return refs;
  }
  function ownedDraftPicks(teamKey,type,{excludePending=true}={}){
    const pending=excludePending?pendingPickRefs(teamKey,type):new Set();
    return draftPickLedger(type).filter(p=>p.owner===teamKey&&!pending.has(p.id));
  }
  function pickLabel(ref,type='Pre-Season'){
    const x=decodePickRef(ref,type),ledger=draftPickLedger(x.type,{season:x.season}),rec=ledger.find(p=>p.id===x.id||p.pick===x.pick),p=rec||x;
    const round=p.round||Math.ceil(Number(p.pick||0)/Math.max(1,D.teams.length));
    return `${p.season} ${p.type} Pick ${p.pick} (R${round})`;
  }
  function pickOptions(teamKey,type,blank='No pick'){
    if(!teamKey) return `<option value="">${blank}</option>`;
    const picks=ownedDraftPicks(teamKey,type);
    return `<option value="">${blank}</option>`+picks.map(p=>`<option value="${esc(p.id)}">Pick ${p.pick} · Round ${p.round}${p.originalOwner!==p.owner?' · from '+esc(team(p.originalOwner).owner):''}</option>`).join('');
  }
  function picksOwnedBy(teamKey,refs,type){
    const ledger=draftPickLedger(type),seen=new Set();
    for(const ref of refs||[]){const x=decodePickRef(ref,type);if(seen.has(x.id))return false;seen.add(x.id);const rec=ledger.find(p=>p.id===x.id);if(!rec||rec.owner!==teamKey)return false;}
    return true;
  }
  function buildPickTransfers(from,to,refs,type){
    return (refs||[]).map(ref=>{const x=decodePickRef(ref,type),rec=draftPickLedger(type,{season:x.season}).find(p=>p.id===x.id)||x;return {id:x.id,type:x.type,season:x.season,pick:x.pick,round:rec.round||0,originalOwner:rec.originalOwner||'',from,to};});
  }
  function scoringLockStatusHtml(){
    const season=String(rosterCycleState()?.season||currentSeason()),x=getScoringSnapshots()?.[season]||{},pre=x.preSeason,mid=x.midSeason;
    const card=(label,snap)=>`<div class="stat-box"><span>${label}</span><strong>${snap?'LOCKED':'NOT LOCKED'}</strong><small>${snap?`From Round ${Number(snap.effectiveFromRound||1)} · ${fmtDate(snap.capturedAt)}`:'Ends when that draft is completed'}</small></div>`;
    return `<div class="notice" style="margin-top:14px"><strong>Scoring roster locks:</strong> the preseason scoring list is captured only after both the Pre-Season Draft and Rookie Draft are complete. It persists until the Mid-Season scoring lock replaces it; completed earlier rounds never use the later list.</div><div class="stat-strip" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px">${card('Pre-Season list',pre)}${card('Mid-Season list',mid)}</div>`;
  }
  function draftOrderPreviewHtml(type){
    type=normalizedDraftType(type); const ledger=draftPickLedger(type),first=ledger.filter(p=>p.round===1),draftSeason=draftSeasonFor(type),source=['Pre-Season','Rookie Draft'].includes(type)?`${draftSeason-1} final ladder reversed${type==='Rookie Draft'?' · same order as Pre-Season Draft':''}`:`${draftSeason} ladder reversed at draft activation`;
    return `<div class="notice"><strong>Order source:</strong> ${esc(source)}. Standard AFL format repeats the same ladder order each round. Approved trades set pick ownership before/during the draft; if a 3-minute clock expires, the Commissioner may push that live pick back one slot, temporarily reordering the next two pick positions.</div><div class="draft-order-preview">${first.map(p=>`<div class="draft-order-chip"><span>${p.pick}</span>${figurehead(p.owner,'sm')}<strong>${esc(team(p.owner).owner)}</strong>${p.owner!==p.originalOwner?`<small>from ${esc(team(p.originalOwner).owner)}</small>`:''}</div>`).join('')}</div>`;
  }
  function approvalDetail(p){
    if(p.type==='TRADE'){
      const x=p.payload||{},a=x.assetsA||{players:[],picks:[]},b=x.assetsB||{players:[],picks:[]},da=x.conditionalDelistsA||[],db=x.conditionalDelistsB||[];
      return `<div class="notice"><strong>Counterparty:</strong> ${p.counterpartyDecidedAt?'Accepted '+fmtDate(p.counterpartyDecidedAt):'Awaiting team acceptance'}</div>${(da.length||db.length)?'<div class="notice conditional-trade-note"><strong>Atomic trade package:</strong> conditional delistings below execute only with this approved trade. Rejecting the trade leaves every listed player on their current roster.</div>':''}${tradeVisualAssetsHtml(p.proposerTeam,p.counterpartyTeam,a,b,p.phase||'Pre-Season',da,db)}${tradeImpactHtml(p.proposerTeam,p.counterpartyTeam,a,b,da,db)}${commissionerProjectedRosterHtml(p.proposerTeam)}${commissionerProjectedRosterHtml(p.counterpartyTeam)}`;
    }
    if(p.type==='SWAP'){
      const x=p.payload||{},l=swapPayloadLegs(x),action=swapActionFor(p.proposerTeam,l.ins,l.outs),before=effectiveRosters(),rosters=effectiveRosters(action),problems=swapProblems(p.proposerTeam,l.ins,l.outs,before);
      return `<div class="notice"><strong>One swap${l.ins.length+l.outs.length>2?` moving ${l.ins.length+l.outs.length} players`:''}:</strong> ${esc(l.ins.map(i=>`${i.player}${i.position?` (${String(i.position).toUpperCase()})`:''}`).join(', '))} onto the Field; ${esc(l.outs.join(', '))} to the Interchange.</div>${problems.length?`<div class="notice danger"><strong>Blocked as things stand:</strong> ${esc(problems.join(' '))}</div>`:''}${rosterImpactTeamHtml(p.proposerTeam,before[p.proposerTeam]||[],rosters[p.proposerTeam]||[],'After proposed swap')}`;
    }
    if(p.type==='DELIST'){
      const x=p.payload||{},players=x.players||[],action={type:'Delisted',status:'CONFIRMED',team:p.proposerTeam,players},rosters=effectiveRosters(action);return `<div class="notice"><strong>Players to remove:</strong> ${esc(players.join(', '))}</div>`+capReadout(p.proposerTeam,rosters)+commissionerProjectedRosterHtml(p.proposerTeam);
    }
    if(p.type==='ELEVATION'){
      const x=p.payload||{},phase=normalizedDraftType(p.phase||'Pre-Season'),season=Number(x.season||elevationSeasonFor(phase)),terms=rookieElevationTerms(phase,season),master=currentSupercoachPlayer(x.player,phase),price=Number(master?.price||x.newSalary||0),positions=positionChoices(master?.position||''),chosen=String(x.position||'').toUpperCase(),action={type:'Rookie elevation',status:'CONFIRMED',team:p.proposerTeam,player:x.player,newSalary:price,newPosition:chosen,contractEnd:terms.contractEnd,listStatus:terms.listStatus},before=effectiveRosters(),after=effectiveRosters(action);
      return `<div class="notice"><strong>Upgrade terms:</strong> ${esc(x.player||'')} · ${money(x.oldSalary||0)} → ${money(price)} · ${esc(x.oldPosition||'')} → ${esc(chosen)} · ${esc(terms.label)} Main contract · expires before ${terms.contractEnd}</div><div class="notice"><strong>Confirmed SuperCoach source:</strong> ${esc(phase)} master list · eligible ${esc(positions.join('/')||'-')}. The Rookie-contract salary/position is not carried into the Main contract.</div>${rosterImpactTeamHtml(p.proposerTeam,before[p.proposerTeam]||[],after[p.proposerTeam]||[],'After rookie elevation')}<div class="notice elevation-used-notice"><strong>Elevations used for ${elevationYearFor(phase,season)}:</strong> ${rookieElevationsUsed(p.proposerTeam,season,phase)} / 1 before this request.</div>${commissionerProjectedRosterHtml(p.proposerTeam)}`;
    }
    if(p.type==='RENEWAL'){
      const x=p.payload||{},season=Number(x.season||rosterCycleState().season||currentSeason()),rows=effectiveRosters()[p.proposerTeam]||[],rec=rows.find(r=>canonicalPlayerName(r.player)===canonicalPlayerName(x.player)),sc=currentSupercoachPlayer(x.player,'Pre-Season'),positions=positionChoices(sc?.position||''),chosen=String(x.position||'').toUpperCase(),price=Number(sc?.price||0),action={type:'Renewal',status:'CONFIRMED',team:p.proposerTeam,player:x.player,newSalary:price,newPosition:chosen,contractEnd:season+2},after=effectiveRosters(action);
      return `<div class="notice"><strong>Renewal terms:</strong> ${esc(x.player||'')} · ${money(rec?.salary||x.oldSalary||0)} → ${money(price)} · ${esc(rec?.position||x.oldPosition||'')} → ${esc(chosen)} · new 3-year Main contract · next renewal due before ${season+3}</div><div class="notice"><strong>Confirmed SuperCoach source:</strong> Preseason master list · eligible ${esc(positions.join('/')||'-')}. Approval may temporarily leave the roster over a cap/list limit; the roster must be legal before the window can close.</div>${rosterImpactTeamHtml(p.proposerTeam,rows,after[p.proposerTeam]||[],'After contract renewal')}${commissionerProjectedRosterHtml(p.proposerTeam)}`;
    }
    if(p.type==='DRAFT_PICK'){
      const x=p.payload||{},pl={player:x.player,club:x.club||'',position:x.position||'',price:Number(x.salary||0),startPrice:Number(x.salary||0)},checks=validateDraft(p.proposerTeam,pl,x.contract||'Main',x.listStatus||'Field',x.position||'');
      return `<div class="notice"><strong>Frozen draft salary:</strong> ${money(x.salary||0)} · ${esc(x.position||'')}</div>`+checks.map(c=>`<div class="rule-check"><span>${esc(c.label)}</span><span class="${c.pass?'check-pass':'check-fail'}">${c.pass?'PASS':'FAIL'} · ${esc(c.detail)}</span></div>`).join('');
    }
    return '';
  }

  function commissionerProposalCards(items){
    if(!items.length)return '<div class="empty">No proposals awaiting approval.</div>';
    return items.map(p=>`<article class="proposal-card commissioner-proposal"><div class="proposal-card-head"><div>${teamIdentity(p.proposerTeam,'sm')}<span class="badge amber">AWAITING COMMISSIONER</span></div><time>${fmtDate(p.createdAt)}</time></div><strong>${esc(proposalTypeLabel(p))}${p.phase?' · '+esc(p.phase):''}</strong><p>${esc(proposalSummary(p))}</p>${approvalDetail(p)}<div class="button-row"><button class="primary-button" data-proposal-approve="${esc(p.id)}">Approve</button><button class="secondary-button" data-proposal-reject="${esc(p.id)}">Reject</button></div></article>`).join('');
  }

  async function buildApproval(id){
    const p=proposalCache.find(x=>String(x.id)===String(id));if(!p){return {error:'Proposal no longer exists.'};}
    if(String(p.status)!=='AWAITING_COMMISSIONER'){return {error:'This proposal is not ready for Commissioner approval.'};}
    let action=null,serverDecided=false,serverActionApplied=false;
    if(p.type==='TRADE'){
      if(!p.counterpartyDecidedAt){return {error:'Trade approval blocked until the other coach accepts it.'};}
      const x=p.payload||{},a=x.assetsA||{players:[],picks:[]},b=x.assetsB||{players:[],picks:[]},da=[...new Set((x.conditionalDelistsA||[]).filter(Boolean))],db=[...new Set((x.conditionalDelistsB||[]).filter(Boolean))],phase=normalizedDraftType(p.phase);
      if(da.length>3||db.length>3){return {error:'Trade approval blocked: maximum three conditional delistings per franchise.'};}
      if(da.some(name=>(a.players||[]).includes(name))||db.some(name=>(b.players||[]).includes(name))){return {error:'Trade approval blocked: a player cannot be both traded away and conditionally delisted.'};}
      {const rk=rookieTradeProblem(p.proposerTeam,a.players)||rookieTradeProblem(p.counterpartyTeam,b.players);if(rk)return {error:`Trade approval blocked: ${rk} Reject this trade instead.`};}
      if(backendConfigured()){
        try{const serverCheck=await commissionerFetch('/rest/v1/rpc/pegs_validate_trade_payload',{method:'POST',body:JSON.stringify({p_team_a:p.proposerTeam,p_team_b:p.counterpartyTeam,p_phase:p.phase,p_payload:p.payload})});if(!serverCheck?.legal){return {error:'Trade approval blocked by current server roster rules.'};}}catch(e){return {error:e.message||'Trade validation failed.'};}
      }
      const currentRosters=effectiveRosters(),ownsPlayers=(key,names)=>(names||[]).every(name=>(currentRosters[key]||[]).some(r=>r.player===name));
      if(!ownsPlayers(p.proposerTeam,a.players||[])||!ownsPlayers(p.counterpartyTeam,b.players||[])){return {error:'Trade approval blocked: a player is no longer owned by the team offering them.'};}
      if(!ownsPlayers(p.proposerTeam,da)||!ownsPlayers(p.counterpartyTeam,db)){return {error:'Trade approval blocked: a conditional delisting player is no longer owned by that franchise.'};}
      if(!picksOwnedBy(p.proposerTeam,a.picks||[],phase)||!picksOwnedBy(p.counterpartyTeam,b.picks||[],phase)){return {error:'Trade approval blocked: a draft pick is no longer owned by the team offering it.'};}
      const test=tradeActionFor(p.proposerTeam,p.counterpartyTeam,a,b,da,db),rosters=effectiveRosters(test);if(!rosterIsLegal(rosters[p.proposerTeam]||[])||!rosterIsLegal(rosters[p.counterpartyTeam]||[])){return {error:'Trade approval blocked by current salary/list/position rules after conditional delistings.'};}
      const fmt=v=>[...(v.players||[]),...(v.picks||[]).map(n=>pickLabel(n,phase))].join(', ')||'No assets',fmtDelists=names=>names.length?` · conditional delist ${names.join(', ')}`:'',pickTransfers=[...buildPickTransfers(p.proposerTeam,p.counterpartyTeam,a.picks||[],phase),...buildPickTransfers(p.counterpartyTeam,p.proposerTeam,b.picks||[],phase)];
      action={...test,teamA:p.proposerTeam,teamB:p.counterpartyTeam,phase,season:currentSeason(),effectiveFromRound:nextUnfinalizedScoringRound(),timestamp:new Date().toISOString(),picks:{[p.proposerTeam]:a.picks||[],[p.counterpartyTeam]:b.picks||[]},pickTransfers,detail:`${phase}: ${team(p.proposerTeam).owner} sends ${fmt(a)}${fmtDelists(da)} · ${team(p.counterpartyTeam).owner} sends ${fmt(b)}${fmtDelists(db)}`};
    }else if(p.type==='SWAP'){
      if(swapClosedReason())return {error:`Swap approval blocked: ${swapClosedReason()} Reject this request instead.`};
      const x=p.payload||{},used=swapsUsed(p.proposerTeam),l=swapPayloadLegs(x),problems=swapProblems(p.proposerTeam,l.ins,l.outs);
      if(problems.length){return {error:`Swap approval blocked: ${problems[0]}`};}
      if(used>=D.rules.maxSwaps){return {error:`Swap approval blocked: ${team(p.proposerTeam).owner} has used all ${D.rules.maxSwaps} swaps for ${swapSeason()}.`};}
      action={...swapActionFor(p.proposerTeam,l.ins,l.outs),season:swapSeason(),effectiveFromRound:nextUnfinalizedScoringRound(),timestamp:new Date().toISOString()};
    }else if(p.type==='DELIST'){
      const x=p.payload||{},players=[...new Set((x.players||[]).filter(Boolean))],rows=effectiveRosters()[p.proposerTeam]||[],owned=new Set(rows.map(r=>r.player));if(!players.length||!players.every(name=>owned.has(name))){return {error:'Delisting approval blocked: one or more players are no longer owned by this team.'};}action={type:'Delisted',status:'CONFIRMED',team:p.proposerTeam,phase:p.phase||'',season:currentSeason(),effectiveFromRound:nextUnfinalizedScoringRound(),players,timestamp:new Date().toISOString(),detail:`${p.phase||'Delisting'}: ${players.join(', ')}`};
    }else if(p.type==='ELEVATION'){
      const x=p.payload||{},phase=normalizedDraftType(p.phase||'Pre-Season'),season=Number(x.season||elevationSeasonFor(phase)),terms=rookieElevationTerms(phase,season),rows=effectiveRosters()[p.proposerTeam]||[],rec=rows.find(r=>r.player===x.player),master=currentSupercoachPlayer(x.player,phase),positions=positionChoices(master?.position||''),chosen=String(x.position||'').toUpperCase(),price=Number(master?.price||0);
      if(!rec||String(rec.contract||'').toLowerCase()!=='rookie'){return {error:'Rookie elevation approval blocked: that player is no longer on a Rookie contract for this franchise.'};}
      if(!master||price<=0||!positions.length){return {error:`Rookie elevation approval blocked: ${x.player||'this player'} has no confirmed ${phase} SuperCoach price/position.`};}
      if(!positions.includes(chosen)){return {error:`Rookie elevation approval blocked: ${chosen||'the selected position'} is not eligible in the confirmed ${phase} SuperCoach list.`};}
      action={type:'Rookie elevation',status:'CONFIRMED',team:p.proposerTeam,player:rec.player,oldSalary:Number(rec.salary||0),newSalary:price,oldPosition:rec.position||'',newPosition:chosen,contractEnd:terms.contractEnd,contractTermYears:terms.years,...(terms.listStatus?{listStatus:terms.listStatus}:{}),season,phase,timestamp:new Date().toISOString(),detail:`${rec.player}: Rookie → Main (${money(rec.salary||0)} → ${money(price)}) · ${chosen} · ${terms.label} contract`};
      const rosters=effectiveRosters(action);if(!rosterIsLegal(rosters[p.proposerTeam]||[])){return {error:'Rookie elevation approval blocked by the current salary, list or Field-position rules.'};}
    }else if(p.type==='RENEWAL'){
      const x=p.payload||{},phase=normalizedDraftType(p.phase||'Pre-Season'),season=Number(x.season||rosterCycleState().season||currentSeason()),rows=effectiveRosters()[p.proposerTeam]||[],rec=rows.find(r=>canonicalPlayerName(r.player)===canonicalPlayerName(x.player)),master=currentSupercoachPlayer(x.player,'Pre-Season'),positions=positionChoices(master?.position||''),chosen=String(x.position||'').toUpperCase(),price=Number(master?.price||0);
      if(phase!=='Pre-Season'||String(rosterCycleState().phase)!=='PRESEASON_WINDOW_OPEN'){return {error:'Renewal approval blocked: the Preseason Roster Window is not open.'};}
      if(!rec||String(rec.contract||'').toLowerCase()!=='main'||Number(rec.contractEnd||0)>season){return {error:'Renewal approval blocked: that Main contract is no longer due for renewal.'};}
      if(!master||price<=0||!positions.length){return {error:`Renewal approval blocked: ${x.player||'this player'} has no confirmed Preseason SuperCoach price/position.`};}
      if(!positions.includes(chosen)){return {error:`Renewal approval blocked: ${chosen||'the selected position'} is not eligible in the confirmed Preseason SuperCoach list.`};}
      action={type:'Renewal',status:'CONFIRMED',team:p.proposerTeam,player:rec.player,oldSalary:Number(rec.salary||0),newSalary:price,oldPosition:rec.position||'',newPosition:chosen,oldContractEnd:Number(rec.contractEnd||0),contractEnd:season+3,contractTermYears:3,season,phase:'Pre-Season',timestamp:new Date().toISOString(),detail:`${rec.player}: renewed at ${money(price)} · ${chosen} · 2-year Main contract · next renewal before ${season+2}`};
    }else if(p.type==='DRAFT_PICK'){
      const x=p.payload||{},pl={player:x.player,club:x.club||'',position:x.position||'',price:Number(x.salary||0),startPrice:Number(x.salary||0)},checks=validateDraft(p.proposerTeam,pl,x.contract||'Main',x.listStatus||'Field',x.position||'');if(!checks.length||!checks.every(c=>c.pass)){return {error:'Draft pick approval blocked by current roster rules.'};}action={type:'Drafted',status:'CONFIRMED',phase:p.phase||'Draft',draftSeason:Number(x.draftSeason||getDraftState().season||D.meta.season),sessionId:x.sessionId||'',pick:Number(x.pick||0),team:p.proposerTeam,player:x.player,position:x.position||'',club:x.club||'',contract:x.contract||'Main',listStatus:x.listStatus||'Field',salary:Number(x.salary||0),timestamp:new Date().toISOString(),detail:`${p.phase||'Draft'} pick ${Number(x.pick||0)}: ${x.player} (${x.position||''}) · ${money(x.salary||0)}`};
    }
    if(!action)return {error:'This request type can’t be approved here.'};
    return {action,p};
  }

  function actionTeams(a){return [...new Set([a.team,a.teamA,a.teamB,...(a.moves||[]).flatMap(m=>[m.from,m.to])].filter(Boolean))];}
  async function approveProposal(id){
    const p=proposalCache.find(x=>String(x.id)===String(id));if(!p){toast('That request no longer exists.');return;}
    if(!backendConfigured()){const b=await buildApproval(id);if(b.error){toast(b.error);return;}addCommissionerAction(b.action);await decideProposal(id,'APPROVED');toast('Approved and applied.');render();renderCommissionerControls();return;}
    let built=null;
    await reviewFlow({
      title:`Approve ${proposalTypeLabel(p)} – ${team(p.proposerTeam).owner}`,
      intro:esc(proposalSummary(p)),
      checks:async()=>{
        await syncFromServer().catch(()=>{});await syncProposals();
        const cur=proposalCache.find(x=>String(x.id)===String(id));
        if(!cur||cur.status!=='AWAITING_COMMISSIONER')return [{ok:false,label:'Still waiting for approval',detail:cur?`It is now ${String(cur.status).toLowerCase().replace(/_/g,' ')}.`:'It no longer exists.'}];
        built=await buildApproval(id);
        return [{ok:true,label:'Still waiting for approval'},{ok:!built.error,label:'Valid under the current lists and rules',detail:built.error||''}];
      },
      preview:async()=>{const before=effectiveRosters(),after=effectiveRosters(built.action);return `<p class="review-detail">${esc(built.action.detail||'')}</p>${rosterDiffHtml(before,after,actionTeams(built.action))}`;},
      confirmLabel:'Approve',
      run:async()=>{
        const out=await officialChange({label:`Approved: ${built.action.detail||proposalTypeLabel(p)}`,audit:'PROPOSAL_APPROVED',detail:{type:p.type,team:p.proposerTeam,counterparty:p.counterpartyTeam||null,proposalId:Number(id)},proposalId:Number(id),backupLabel:`Before approving ${proposalTypeLabel(p)} #${id}`},()=>{addCommissionerAction(built.action);});
        await syncProposals();render();renderCommissionerControls();
        return {message:'Approved and applied.',undo:out.undo};
      }
    });
    await syncProposals();render();renderCommissionerControls();
  }

  async function rejectProposal(id){
    const p=proposalCache.find(x=>String(x.id)===String(id));if(!p||p.status!=='AWAITING_COMMISSIONER'){toast('That request is not waiting for your decision.');return;}
    const note=prompt(`Decline ${team(p.proposerTeam).owner}’s ${proposalTypeLabel(p).toLowerCase()}?\n\nReason (optional – the coach will see this):`,'');if(note===null)return;
    try{
      if(backendConfigured()){await commissionerRpc('pegs_reject_proposal',{p_proposal_id:Number(id),p_note:String(note||'').trim()});void flushNotifications(true);}
      else await decideProposal(id,'REJECTED',note);
      await syncProposals();toast('Request declined. The coach has been told.');
    }catch(e){toast(serverError(e).message);await syncProposals();}
    render();renderCommissionerControls();
  }

  function liveFeedSummary(){
    const f=getLiveFeed(),players=Object.values(f.players||{}),counts={}; players.forEach(p=>{const k=String(p.status||'TBC').toUpperCase();counts[k]=(counts[k]||0)+1;});
    if(!players.length)return '<div class="notice"><strong>No live feed loaded.</strong> Once the free provider function is configured, player selections and SuperCoach scores can refresh automatically.</div>';
    const expected=Number(f.expectedGameCount||0),matched=Number(f.matchedGameCount||f.games?.length||0),completed=Number(f.completedGameCount||0),gameBadge=expected?`<span class="badge ${matched>=expected?'green':'red'}">Games ${matched}/${expected}</span><span class="badge ${completed>=expected?'green':'amber'}">FT ${completed}/${expected}</span>`:'';
    return `<div class="live-feed-summary"><div><span class="eyebrow">Live data</span><h3>${esc(f.source||'SuperCoach feed')}</h3><p>${currentSeason()} · Round ${Number(f.round||0)} · ${fmtDate(f.updatedAt)}</p></div><div class="status-chip-row">${gameBadge}<span class="badge green">Selected ${counts.SELECTED||counts.PLAYINGNEXTROUND||0}</span><span class="badge red">Out ${(counts.OUT||0)+(counts.NOT_SELECTED||0)+(counts.NOTPLAYINGNEXTROUND||0)+(counts.INJURED||0)}</span><span class="badge amber">Emergency ${counts.EMERGENCY||0}</span></div></div>${(f.warnings||[]).length?`<div class="notice warning-notice" style="margin-top:10px"><strong>Feed check:</strong> ${esc((f.warnings||[]).join(' · '))}</div>`:''}`;
  }
  let liveSyncWarned=false,liveSyncBusy=false;
  function reportLiveFailure(e,force){
    console.warn('Live score sync',e);
    if(!commissionerLoggedIn())return;
    if(!force){if(liveSyncWarned)return;liveSyncWarned=true;}
    const why=String(e?.message||'').replace(/^Error:\s*/,'').replace(/[.\s]+$/,'').slice(0,160);
    toast(`Live score sync failed${why?`: ${why}`:''}. Commissioner overrides remain available.`);
  }
  // Is there a round being played that the automatic refresh should follow?
  function liveSyncDue(){
    const active=activeSeasonSetup();
    if(!active||active.liveScoringEnabled===false)return false;
    const round=Number(effectiveCurrentRound());
    if(round===0&&!openingRoundBankingAllowed(currentSeason()))return false;
    if(roundFinalized(round))return false;
    if(round>Number(finalsConfig(active).grandFinalRound||99))return false;
    const token=round===0?'OR':round,parsed=applySeasonFixtureRules(parseAflFixtureCsv(active.aflFixtureCsv||''),currentSeason());
    if(!(parsed.games||[]).some(g=>g.round===token))return false;
    const feed=getLiveFeed();
    if(Number(feed.season)===currentSeason()&&Number(feed.round)===round&&feed.complete&&Date.now()-Date.parse(feed.updatedAt||0)<30*60*1000)return false;
    return true;
  }
  let liveSeasonSeen={season:null,at:0};
  async function liveSeasonProbe(fetchSlice,club,fresh=false){
    // Only a matching answer is reused; a mismatch is checked again next time.
    if(!fresh&&liveSeasonSeen.at&&liveSeasonSeen.season===currentSeason()&&Date.now()-liveSeasonSeen.at<30*60*1000)return liveSeasonSeen.season;
    try{const x=await fetchSlice({mode:'team',team:club});liveSeasonSeen={season:Number(x?.sourceSeason)||null,at:Date.now()};}
    catch(_){liveSeasonSeen={season:null,at:0};}
    return liveSeasonSeen.season;
  }
  async function syncLiveProvider(force=false,roundOverride=null){
    if(!backendConfigured()){if(force&&commissionerLoggedIn())toast('Configure the free Supabase backend first; automatic SuperCoach sync uses its Edge Function.');return;}
    if(!force&&(liveSyncBusy||!liveSyncDue()))return;
    liveSyncBusy=true;
    try{
      const fn=CONFIG.liveScoreFunction||'supercoach-sync',round=roundOverride===null?effectiveCurrentRound():Number(roundOverride),base=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`;
      if(Number(round)===0&&!openingRoundBankingAllowed(currentSeason()))throw new Error('Opening Round banking was retired after the 2026 season.');
      const parsed=applySeasonFixtureRules(parseAflFixtureCsv(activeSeasonSetup()?.aflFixtureCsv||''),currentSeason()),token=Number(round)===0?'OR':Number(round),roundGames=(parsed.games||[]).filter(g=>g.round===token);
      if(!roundGames.length)throw new Error(`No AFL fixture games are configured for ${Number(round)===0?'Opening Round':'Round '+round}.`);
      const headers={apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+(backendToken()||commissionerBackendToken()||CONFIG.supabaseAnonKey)};
      const fetchSlice=async params=>{const qs=new URLSearchParams(params);const res=await fetch(`${base}?${qs.toString()}`,{headers});if(!res.ok)throw new Error(await res.text());return await res.json();};
      // v15: keep what earlier syncs this round learned from team lists, so a
      // player left out of the team still has a record after the games.
      // Which season is SuperCoach Live showing? (Team pages say; checked at most every 30 minutes.)
      const probe=await liveSeasonProbe(fetchSlice,roundGames[0].home,force);
      if(probe&&probe!==currentSeason())throw Object.assign(new Error(`SuperCoach Live is still showing the ${probe} season, not ${currentSeason()}. Nothing was saved.`),{wrongSeason:true});
      const prevFeed=getLiveFeed(),sameRound=Number(prevFeed.season)===currentSeason()&&Number(prevFeed.round)===Number(round);
      const players=sameRound?JSON.parse(JSON.stringify(prevFeed.players||{})):{},games=[],warnings=[];
      // Each AFL match is a separate Edge Function invocation. This keeps every
      // free-tier worker well below Supabase's CPU limit instead of parsing a whole
      // AFL round inside one invocation.
      for(const g of roundGames){
        try{
          const x=await fetchSlice({mode:'match',season:String(currentSeason()),round:String(Number(round)||0),home:g.home,away:g.away});
          if(x.sourceSeason&&Number(x.sourceSeason)!==currentSeason())throw Object.assign(new Error(`SuperCoach Live is showing the ${x.sourceSeason} season, not ${currentSeason()}. Nothing was saved.`),{wrongSeason:true});
          if(x.game)games.push({...x.game,expected:true});
          for(const [key,p] of Object.entries(x.players||{}))players[key]={...(players[key]||{}),...p};
        }catch(e){if(e?.wrongSeason)throw e;console.warn(e);warnings.push(`Match feed unavailable: ${g.home} v ${g.away}`);}
      }
      const allFinal=games.length===roundGames.length&&games.every(g=>String(g.status||'').toUpperCase()==='FT');
      // Team pages are only needed while a round is pre-game/live. Once every
      // match is final, actual scores are sufficient and we avoid 18 extra calls.
      if(!allFinal){
        const clubs=[...new Set(roundGames.flatMap(g=>[g.home,g.away]))];
        for(const club of clubs){
          try{
            const x=await fetchSlice({mode:'team',team:club});
            for(const [key,p] of Object.entries(x.players||{})){
              const matchRec=players[key]||{};
              // Team pages are authoritative for selection availability and
              // projections. Match pages are authoritative for actual score and
              // match state. Do not let a generic match-page SELECTED flag overwrite
              // OUT / emergency / injury markers from the team list.
              players[key]=mergeProviderTeamRecord(matchRec,p);
            }
          }catch(e){console.warn(e);warnings.push(`${club} selection/projection feed unavailable`);}
        }
      }
      if(allFinal){
        // Clubs that played but where a rostered PEGS player has no record yet:
        // read those clubs' squad lists so "did not play" is told apart from a name mismatch.
        const temp={players},clubsPlayed=new Set(games.flatMap(g=>[normalizeAflCode(g.home),normalizeAflCode(g.away)]).filter(Boolean)),need=new Set();
        for(const t of D.teams)for(const p of teamRoundPlayers(round,t.key)){const code=normalizeAflCode(p.club);if(code&&clubsPlayed.has(code)&&!feedRecordFor(p.player,p.club,temp))need.add(code);}
        for(const club of need){
          try{const x=await fetchSlice({mode:'team',team:club});for(const [key,p] of Object.entries(x.players||{}))if(!players[key])players[key]={...p,status:'OUT',gameStatus:'FT',actual:0,squadOnly:true};}
          catch(e){console.warn(e);warnings.push(`${club} squad list unavailable`);}
        }
      }
      const expectedGameCount=roundGames.length,matchedGameCount=games.length,completedGameCount=games.filter(g=>String(g.status||'').toUpperCase()==='FT').length,complete=matchedGameCount>=expectedGameCount&&completedGameCount>=expectedGameCount;
      if(matchedGameCount<expectedGameCount)warnings.push(`Only ${matchedGameCount}/${expectedGameCount} AFL games were retrieved for Round ${round}.`);
      else if(completedGameCount<expectedGameCount)warnings.push(`${completedGameCount}/${expectedGameCount} AFL games are final for Round ${round}.`);
      const feed={season:currentSeason(),round:Number(round),source:'Supercoach.live (split free-tier sync)',updatedAt:new Date().toISOString(),players,games,warnings,expectedGameCount,matchedGameCount,completedGameCount,complete};
      saveLiveFeed(feed,{share:commissionerLoggedIn()});
      if(force)toast(`Live SuperCoach data synced for Round ${feed.round}: ${matchedGameCount}/${expectedGameCount} AFL games.`);
      backgroundRefreshUi({commissioner:true});
    }catch(e){reportLiveFailure(e,force);}
    finally{liveSyncBusy=false;}
  }
  function captureOpeningRoundBank(){
    const setup=activeSeasonSetup(),feed=getLiveFeed(); if(!openingRoundBankingAllowed(currentSeason())){toast('Opening Round banking was retired after 2026.');return;} if(!setup?.openingRound?.enabled){toast('This season has no Opening Round.');return;} if(Number(feed.season)!==currentSeason()||Number(feed.round)!==0){toast('Sync Opening Round data first.');return;}
    const players={}; for(const [key,p] of Object.entries(feed.players||{})){if(p.actual!==null&&p.actual!==undefined&&String(p.gameStatus||'').toUpperCase()==='FT')players[key]={player:p.player,club:p.club,actual:Number(p.actual),source:p.source||feed.source};}
    const all=getOpeningBank(); all[String(currentSeason())]={season:currentSeason(),capturedAt:new Date().toISOString(),players}; saveOpeningBank(all); toast(`${Object.keys(players).length} Opening Round scores banked.`); render(); renderCommissionerControls();
  }
  function finalLadderSeeds(){
    return [...effectiveLadder()].sort((a,b)=>Number(a.position)-Number(b.position)).slice(0,4).map(x=>x.team).filter(Boolean);
  }
  function seedFinalsAutomatically(setup){
    const seeds=finalLadderSeeds();
    if(seeds.length!==4||new Set(seeds).size!==4)return setup;
    const f=seasonFinalsForRegularRounds(setup.pegsRegularRounds);
    return {...setup,finals:{...f,bracket:{seededAt:new Date().toISOString(),seedSource:'FINAL_REGULAR_LADDER',seeds}}};
  }
  async function closeCurrentSeason({captured=false}={}){
    if(backendConfigured()&&!captured)return closeSeasonFlow();
    let setup=activeSeasonSetup();
    if(!setup)throw new Error('There is no active season to close.');
    const f=finalsConfig(setup),gfRound=Number(f.grandFinalRound),gfRecord=roundFinalized(gfRound),bracket=calculatedFinalsBracket(setup),gf=bracket?.gf;
    if(!gfRecord)throw new Error(`Finalise the Grand Final (Round ${gfRound}) before closing the season.`);
    const result=gf?.home&&gf?.away?finalsResult(gfRound,gf.home,gf.away):null;
    if(!result?.winner)throw new Error('The Grand Final needs a confirmed winner before the season can be closed.');
    setup={...setup,active:false,status:'COMPLETE',currentRound:gfRound,completedThroughRound:gfRound,seasonClosedAt:new Date().toISOString(),premier:result.winner,runnerUp:result.loser,finals:{...setup.finals,bracket:setup.finals?.bracket||bracket}};
    saveSeasonSetup(setup);
    setRosterCyclePhase('PRESEASON_LIST_PENDING',{season:Number(setup.season)+1,reason:'previous_season_closed'});
    commissionerTab='season';
    toast(`${setup.season} season closed. Capture and confirm the ${setup.season+1} SuperCoach player list before opening preseason roster management.`);
    if(!backendConfigured()){render();renderCommissionerControls();}
    return true;
  }
  async function finalizeRound(round,force=false,{captured=false}={}){
    if(backendConfigured()&&!captured)return finaliseRoundFlow(round,force);
    let setup=activeSeasonSetup();if(!setup)throw new Error('Activate a season setup first.');
    const midAfter=midSeasonDraftRound(setup.midSeasonDraftAfterRound,setup.pegsRegularRounds);
    if(rosterCycleBlocksRound(setup)&&Number(round)>midAfter)throw new Error(`Round ${round} is locked until the Mid-Season Roster Window closes and the Mid-Season Draft is completed.`);
    const feed=getLiveFeed(),expected=Number(feed.expectedGameCount||0),matched=Number(feed.matchedGameCount||feed.games?.length||0),completed=Number(feed.completedGameCount||0);
    if(!force&&Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round)&&expected>0&&(matched<expected||completed<expected))throw new Error(`Round ${round} is incomplete: ${matched}/${expected} games retrieved and ${completed}/${expected} final. Sync again or use Finalise anyway.`);
    const result=roundResultFor(round,force);
    if(result.checks.missing.length)throw new Error(`No score found for ${result.checks.missing.map(m=>`${m.player} (${team(m.team).owner})`).join(', ')}. Their club played – link the name or confirm they did not play on the Players page.`);
    captureRoundResult(currentSeason(),round,result,{force});
    const f=finalsConfig(setup),regular=Number(setup.pegsRegularRounds||20),isFinalRegular=Number(round)===regular,isGrandFinal=Number(round)===Number(f.grandFinalRound),nextRound=isGrandFinal?Number(round):Number(round)+1;
    setup={...setup,completedThroughRound:Math.max(Number(setup.completedThroughRound||0),Number(round)),currentRound:nextRound,status:isGrandFinal?'AWAITING_CLOSE':'ACTIVE',updatedAt:new Date().toISOString()};
    if(isFinalRegular)setup=seedFinalsAutomatically(setup);
    saveSeasonSetup(setup);
    if(isFinalRegular)setRosterCyclePhase('FINALS',{season:setup.season,reason:'regular_season_complete'});
    else if(Number(round)===midAfter&&!getScoringSnapshots()?.[String(setup.season)]?.midSeason)setRosterCyclePhase('MIDSEASON_LIST_PENDING',{season:setup.season,reason:'midseason_break_reached'});
    if(isGrandFinal)toast(`${roundLabel(round)} finalised. Close the season when you are ready.`);
    else if(isFinalRegular){const seeds=setup.finals?.bracket?.seeds||[];toast(`${roundLabel(round)} finalised. Final top four locked${seeds.length===4?`: ${seeds.map((k,i)=>`${i+1}. ${team(k).name}`).join(' · ')}`:''}.`);}
    else if(Number(round)===midAfter)toast(`${roundLabel(round)} finalised. Capture and confirm the current SuperCoach player list before opening the Mid-Season Roster Window; Round ${Number(round)+1} stays locked.`);
    else toast(`${roundLabel(round)} finalised${force?' (game check overridden)':''}.`);
    if(!backendConfigured()){render();renderCommissionerControls();}
    return result;
  }
  function seasonRoundPreview(setup){
    const rounds=setup.rounds||[]; if(!rounds.length)return '<div class="notice"><strong>No AFL fixture loaded yet.</strong> Retrieve it by season, or paste/upload a fixture manually as a fallback.</div>';
    const legacyOR=openingRoundBankingAllowed(setup?.season),byeRounds=rounds.filter(r=>(r.byeClubs||[]).length),scoreCount=r=>legacyOR?Math.min(18,Number(r.aflTeamsPlaying||18)+[...new Set((r.bankClubs||[]).map(normalizeAflCode).filter(Boolean))].length):Math.min(18,Math.max(0,Number(r.aflTeamsPlaying||18)));
    const rows=rounds.slice(0,Math.max(1,Math.min(30,rounds.length))).map(r=>`<tr><td>${r.round}</td><td><strong>${scoreCount(r)}</strong></td><td>${(r.byeClubs||[]).join(', ')||'—'}</td>${legacyOR?`<td>${(r.bankClubs||[]).join(', ')||'—'}</td>`:''}</tr>`).join('');
    const source=setup.fixtureSource?`<div class="fixture-source">Fixture source: <strong>${esc(setup.fixtureSource)}</strong>${setup.fixtureRetrievedAt?` · retrieved ${fmtDate(setup.fixtureRetrievedAt)}`:''}</div>`:'';
    const policy=legacyOR?`<div class="stat-box"><span>Opening Round</span><strong>${setup.openingRound?.enabled?'YES':'NO'}</strong></div>`:`<div class="stat-box"><span>Scoring rule</span><strong>AFL clubs playing</strong></div>`;
    const note=legacyOR?'':`<div class="notice" style="margin-bottom:12px"><strong>Post-2026 bye scoring:</strong> the number of PEGS player scores counted equals the number of AFL clubs playing that round. No Opening Round scores are banked.</div>`;
    return `${source}${note}<div class="stat-strip" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px">${policy}<div class="stat-box"><span>Bye rounds</span><strong>${byeRounds.length}</strong></div><div class="stat-box"><span>AFL rounds loaded</span><strong>${rounds.length}</strong></div></div><div class="table-wrap setup-round-table"><table class="data-table"><thead><tr><th>Round</th><th>PEGS scores count</th><th>AFL byes</th>${legacyOR?'<th>OR banked clubs</th>':''}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function seasonFixturePreview(fixtures,limit=24){
    if(!fixtures?.length)return '<div class="empty">No PEGS H2H fixture loaded.</div>'; const grouped={}; fixtures.forEach(f=>(grouped[f.round]||(grouped[f.round]=[])).push(f));
    return `<div class="fixture-setup-preview" tabindex="0" role="region" aria-label="Fixture preview">${Object.entries(grouped).slice(0,limit).map(([r,fs])=>`<div class="setup-fixture-round"><strong>R${r}</strong><span>${fs.map(f=>`${esc(team(f.home).owner)} v ${esc(team(f.away).owner)}`).join(' · ')}</span></div>`).join('')}</div>`;
  }

  function seasonFixtureVerified(setup){
    return Boolean(setup?.fixtureVerified)&&Number(setup?.fixtureProviderYear||0)===Number(setup?.season||0)&&Number(setup?.aflGameCount||0)>0;
  }
  function seasonFixtureCoverage(setup){
    const f=finalsConfig(setup),required=Number(f.grandFinalRound),available=Math.max(0,...(setup?.rounds||[]).map(r=>Number(r.round||0)));
    return {required,available,ok:available>=required};
  }
  function seasonStructurePreview(setup){
    const regular=Math.max(1,Number(setup?.pegsRegularRounds||20)),mid=midSeasonDraftRound(setup?.midSeasonDraftAfterRound,regular),f=finalsConfig(setup);
    return `<div class="season-structure-map">
      <div class="season-structure-node main"><span class="season-structure-kicker">Regular season</span><strong>Rounds 1–${regular}</strong><small>${regular} head-to-head rounds</small></div>
      <div class="season-structure-connector"><span>→</span></div>
      <div class="season-structure-node draft"><span class="season-structure-kicker">Mid-season roster break</span><strong>After R${mid}</strong><small>Window → Draft → Lock</small></div>
      <div class="season-structure-connector"><span>→</span></div>
      <div class="season-structure-node finals"><span class="season-structure-kicker">Finals Week 1</span><strong>R${f.week1Round}</strong><small>1st v 2nd · 3rd v 4th</small></div>
      <div class="season-structure-connector"><span>→</span></div>
      <div class="season-structure-node finals"><span class="season-structure-kicker">Preliminary</span><strong>R${f.preliminaryRound}</strong><small>QF loser v EF winner</small></div>
      <div class="season-structure-connector"><span>→</span></div>
      <div class="season-structure-node grand"><span class="season-structure-kicker">Grand Final</span><strong>R${f.grandFinalRound}</strong><small>Winner crowned</small></div>
    </div>`;
  }
  function fixtureConfirmationHtml(setup){
    const verified=seasonFixtureVerified(setup),coverage=seasonFixtureCoverage(setup);
    if(!verified)return `<div class="fixture-confirm-card required"><div class="fixture-confirm-icon">!</div><div><span class="eyebrow">Required before activation</span><h3>AFL fixture not confirmed</h3><p>Use <strong>Retrieve AFL fixture</strong>. Season activation stays locked until the published fixture is successfully retrieved for ${Number(setup?.season||0)}.</p></div><span class="badge amber">REQUIRED</span></div>`;
    const source=setup.fixtureSource||'AFL fixture provider',when=setup.fixtureVerifiedAt||setup.fixtureRetrievedAt;
    return `<div class="fixture-confirm-card ${coverage.ok?'confirmed':'warning'}"><div class="fixture-confirm-icon">${coverage.ok?'✓':'!'}</div><div><span class="eyebrow">AFL fixture verification</span><h3>${coverage.ok?'Fixture confirmed':'Fixture retrieved · rounds incomplete'}</h3><p>${esc(source)}${when?` · ${fmtDate(when)}`:''} · ${Number(setup.aflGameCount||0)} games · ${Number((setup.rounds||[]).length)} rounds. ${coverage.ok?`Covers PEGS through the Grand Final in R${coverage.required}.`:`PEGS needs AFL fixture coverage through R${coverage.required}, but only R${coverage.available} is loaded.`}</p></div><span class="badge ${coverage.ok?'green':'amber'}">${coverage.ok?'CONFIRMED':'CHECK ROUNDS'}</span></div>`;
  }
  function seasonActivationReadiness(setup,fixtures=null){
    const pegs=fixtures||setup?.pegsFixtures||[],regular=Number(setup?.pegsRegularRounds||20),fixtureErrors=validatePegsFixture(pegs,regular),coverage=seasonFixtureCoverage(setup),roster=preSeasonRosterReady(setup?.season);
    return {
      structure:Boolean(regular>=1&&Number(setup?.midSeasonDraftAfterRound||0)>=1&&Number(setup?.midSeasonDraftAfterRound||0)<regular),
      afl:seasonFixtureVerified(setup)&&coverage.ok,
      pegs:pegs.length>0&&!fixtureErrors.length,
      finals:Boolean(finalsConfig(setup).grandFinalRound===regular+3),
      roster,
      fixtureErrors
    };
  }
  function seasonActivationChecklistHtml(setup,fixtures=null){
    const r=seasonActivationReadiness(setup,fixtures),rows=[['Season structure',r.structure,`${Number(setup.pegsRegularRounds||20)} H2H rounds · roster break after R${Number(setup.midSeasonDraftAfterRound||0)} · finals R${finalsConfig(setup).week1Round}–R${finalsConfig(setup).grandFinalRound}`],['Preseason roster cycle',r.roster,r.roster?'Preseason window closed · Pre-Season Draft complete · Rookie Draft complete · rosters locked':'Close the preseason window, complete the Pre-Season Draft, then complete the Rookie Draft'],['AFL fixture',r.afl,r.afl?'Retrieved and verified for the full PEGS season':'Successful fixture retrieval is required'],['PEGS fixture',r.pegs,r.pegs?'Every team has one matchup per H2H round':(r.fixtureErrors[0]||'Generate or correct the H2H fixture')],['Finals schedule',r.finals,'Top 4 locks automatically after the final H2H round']];
    return `<div class="activation-checklist">${rows.map(([label,ok,detail])=>`<div class="activation-check ${ok?'pass':'wait'}"><span class="activation-check-icon">${ok?'✓':'•'}</span><div><strong>${esc(label)}</strong><small>${esc(detail)}</small></div><span class="badge ${ok?'green':'neutral'}">${ok?'READY':'WAITING'}</span></div>`).join('')}</div>`;
  }
  function roundPhaseStrip(setup){
    const regular=Number(setup?.pegsRegularRounds||20),f=finalsConfig(setup),completed=Number(setup?.completedThroughRound||0),current=Number(setup?.currentRound||1),closed=String(setup?.status||'').toUpperCase()==='COMPLETE',awaitClose=String(setup?.status||'').toUpperCase()==='AWAITING_CLOSE';
    const stateFor=(round,start,end=round)=>closed?'done':completed>=end?'done':current>=start&&current<=end?'active':'future';
    const items=[{label:'Regular H2H',sub:`R1–R${regular}`,state:stateFor(regular,1,regular)},{label:'Finals Week 1',sub:`R${f.week1Round}`,state:stateFor(f.week1Round,f.week1Round)},{label:'Preliminary',sub:`R${f.preliminaryRound}`,state:stateFor(f.preliminaryRound,f.preliminaryRound)},{label:'Grand Final',sub:`R${f.grandFinalRound}`,state:stateFor(f.grandFinalRound,f.grandFinalRound)},{label:'Close season',sub:closed?'Complete':awaitClose?'Ready':'After GF',state:closed?'done':awaitClose?'active':'future'}];
    return `<div class="round-phase-strip">${items.map((x,i)=>`<div class="round-phase-item ${x.state}"><span>${x.state==='done'?'✓':i+1}</span><div><strong>${x.label}</strong><small>${x.sub}</small></div></div>`).join('')}</div>`;
  }
  function rosterCycleTimelineHtml(cycle=rosterCycleState()){
    const phases=[['PRESEASON_LIST_PENDING','SC list','Capture · Confirm'],['PRESEASON_WINDOW_OPEN','Preseason window','Renew · Trade · Delist · Elevate'],['PRESEASON_DRAFT','Pre-Season Draft','Main contracts'],['ROOKIE_DRAFT','Rookie Draft','Immediately after'],['ROSTERS_LOCKED','Regular season','Rosters locked'],['MIDSEASON_LIST_PENDING','SC list','Capture · Confirm'],['MIDSEASON_WINDOW_OPEN','Mid-season window','Trade · Delist · Elevate'],['MIDSEASON_DRAFT','Mid-Season Draft','Main contracts only'],['POST_MIDSEASON_LOCKED','Post mid-season','Rosters locked'],['FINALS','Finals','Rosters locked']];
    const order=phases.map(x=>x[0]),idx=Math.max(0,order.indexOf(cycle.phase));
    return `<div class="roster-cycle-strip">${phases.map((x,i)=>`<div class="roster-cycle-step ${i<idx?'done':i===idx?'active':'future'}"><span>${i<idx?'✓':i+1}</span><div><strong>${x[1]}</strong><small>${x[2]}</small></div></div>`).join('')}</div>`;
  }
  function rosterCyclePhaseTitle(phase){return ({PRESEASON_LIST_PENDING:'Preseason SuperCoach List',PRESEASON_WINDOW_OPEN:'Preseason Roster Window',PRESEASON_DRAFT:'Pre-Season Draft',ROOKIE_DRAFT:'Rookie Draft',ROSTERS_LOCKED:'Rosters Locked',MIDSEASON_LIST_PENDING:'Mid-Season SuperCoach List',MIDSEASON_WINDOW_OPEN:'Mid-Season Roster Window',MIDSEASON_DRAFT:'Mid-Season Draft',POST_MIDSEASON_LOCKED:'Rosters Locked',FINALS:'Finals · Rosters Locked'}[phase]||'Roster Cycle');}
  function playerNameCheckHtml(m){
    const nc=m?.name_check||{},unresolved=m?.missing_roster_players||[],nick=nc.nickname_matches||[],moves=nc.club_changes||[],gone=nc.not_on_list_players||[],drops=m?.dropped_rows||[],merges=m?.merged_duplicates||[],clubs=m?.club_results||[];
    const teamLabel=k=>esc(team(k)?.owner||k);
    const scPlayers=(m?.players||[]);
    const optionsFor=row=>{
      const cand=row.candidates||[],candKeys=new Set(cand.map(c=>c.scKey));
      const sameClub=scPlayers.filter(p=>!p.listed&&(normalizeAflCode(p.club)||p.club)===row.club&&!candKeys.has(scPlayerKey(p))).sort((a,b)=>(a.scName||a.player).localeCompare(b.scName||b.player));
      const opt=(key,label)=>`<option value="${esc(key)}">${esc(label)}</option>`;
      return `<option value="">Choose…</option>${cand.length?`<optgroup label="Likely match">${cand.map(c=>opt(c.scKey,`${c.scName} · ${clubCodeLabel(c.club)}`)).join('')}</optgroup>`:''}${sameClub.length?`<optgroup label="Other unlisted ${esc(clubCodeLabel(row.club))} players">${sameClub.map(p=>opt(scPlayerKey(p),`${p.scName||p.player} · ${p.position} · ${money(p.price)}`)).join('')}</optgroup>`:''}<option value="__not_on_list__">Not on an AFL list (retired / delisted)</option>`;
    };
    const summary=`<div class="name-check-summary"><span class="badge green">${Number(nc.exact||0)} exact</span><span class="badge blue">${Number(nc.nickname||0)+Number(nc.confirmed||0)} nickname / confirmed</span><span class="badge neutral">${gone.length} not on an AFL list</span><span class="badge ${unresolved.length?'amber':'green'}">${unresolved.length} need a decision</span></div>`;
    const review=unresolved.length?`<div class="notice amber" style="margin-top:12px"><strong>${unresolved.length} PEGS roster player${unresolved.length===1?' is':'s are'} not matched to the SuperCoach list.</strong> Pick the matching SuperCoach player, or mark them as not on an AFL list. The list can't be confirmed until each one is decided, because an unmatched rostered player would otherwise appear in the draft pool.</div>
      <div class="name-check-table">${unresolved.map(row=>`<div class="name-check-row"><div><strong>${esc(row.player)}</strong><small>${teamLabel(row.teamKey)} · ${esc(clubCodeLabel(row.club))} · ${esc(row.contract||'')} ${esc(row.position||'')}</small></div><select class="select" data-identity-roster="${esc(row.player)}" aria-label="SuperCoach match for ${esc(row.player)}">${optionsFor(row)}</select></div>`).join('')}</div>
      <div class="button-row"><button class="secondary-button" id="save-identity-decisions">Save name decisions</button></div>`:'';
    const nickList=nick.length?`<details class="name-check-details"><summary>${nick.length} matched by nickname or earlier decision: check these</summary>${nick.map(x=>`<div class="name-check-row"><div><strong>${esc(x.player)}</strong> <span class="name-check-arrow">=</span> <strong>${esc(x.scName)}</strong><small>${teamLabel(x.teamKey)} · ${esc(clubCodeLabel(x.scClub))} · ${x.method==='confirmed'?'your earlier decision':'nickname'}</small></div><button class="link-button" data-identity-reject="${esc(x.player)}" data-sc-key="${esc(x.scKey)}">Not the same player</button></div>`).join('')}</details>`:'';
    const moveList=moves.length?`<details class="name-check-details"><summary>${moves.length} rostered player${moves.length===1?' has':'s have'} a different AFL club on SuperCoach</summary>${moves.map(x=>`<div class="name-check-row"><div><strong>${esc(x.player)}</strong><small>${teamLabel(x.teamKey)} · PEGS: ${esc(clubCodeLabel(x.club))} → SuperCoach: ${esc(clubCodeLabel(x.scClub))}</small></div></div>`).join('')}</details>`:'';
    const goneList=gone.length?`<details class="name-check-details"><summary>${gone.length} marked not on an AFL list</summary>${gone.map(x=>`<div class="name-check-row"><div><strong>${esc(x.player)}</strong><small>${teamLabel(x.teamKey)} · ${esc(clubCodeLabel(x.club))}</small></div><button class="link-button" data-identity-undo-not-on-list="${esc(x.player)}">Undo</button></div>`).join('')}</details>`:'';
    const flaggedClubs=clubs.filter(c=>c.low||c.dropFromPrevious);
    const quality=`<details class="name-check-details" ${flaggedClubs.length||drops.length?'open':''}><summary>Capture quality: ${clubs.length}/18 clubs${flaggedClubs.length?` · ${flaggedClubs.length} club${flaggedClubs.length===1?'':'s'} to check`:''}${drops.length?` · ${drops.length} row${drops.length===1?'':'s'} without price/position`:''}${merges.length?` · ${merges.length} duplicate${merges.length===1?'':'s'} merged`:''}</summary>
      <div class="name-check-clubs">${clubs.map(c=>`<span class="${c.low||c.dropFromPrevious?'is-flagged':''}" title="${c.previous!=null?`Previous list: ${c.previous}`:''}"><b>${esc(c.club)}</b>${Number(c.kept??c.count)}${c.dropFromPrevious?` <small>was ${c.previous}</small>`:''}</span>`).join('')}</div>
      ${drops.length?`<p class="name-check-note"><strong>Skipped (no price or position):</strong> ${esc(drops.slice(0,20).map(d=>`${d.player} (${d.club}, ${d.reason})`).join(', '))}${drops.length>20?'…':''}</p>`:''}
      ${merges.length?`<p class="name-check-note"><strong>Merged duplicates:</strong> ${esc(merges.map(d=>`${d.dropped} → ${d.kept} (${d.club})`).join(', '))}</p>`:''}</details>`;
    return `<section class="name-check" style="margin-top:14px"><div class="section-title"><div><span class="eyebrow">Name check</span><h3>Every PEGS roster player against this list</h3></div></div>${summary}${review}${nickList}${moveList}${goneList}${quality}</section>`;
  }
  function openWindowNameCheckHtml(cycle=rosterCycleState()){
    const r=playerMasterReadiness(playerMasterPhaseForCycle(cycle),cycle.season);if(!r.match)return '';
    const m=reconcilePlayerMaster(r.master);if(!Number(m.missing_roster_count||0))return '';
    return `<section class="card card-pad player-master-gate">${playerNameCheckHtml(m)}</section>`;
  }
  function playerMasterGateHtml(cycle=rosterCycleState()){
    const phase=playerMasterPhaseForCycle(cycle),r=playerMasterReadiness(phase,cycle.season),match=r.match,m=match?reconcilePlayerMaster(r.master):r.master,complete=r.complete,confirmed=r.confirmed,listed=match?Number(m?.listed_count||0):0,unlisted=match?Number(m?.unlisted_count||0):0,missing=match?Number(m?.missing_roster_count||0):0,total=match?Number(m?.player_count||m?.players?.length||0):0;
    const seasonState=match?playerListSeasonStatus(m):{ok:false},seasonBlocked=match&&complete&&!seasonState.ok;
    const status=!match?'NOT CAPTURED':!complete?'INCOMPLETE':seasonBlocked?'SEASON NOT VERIFIED':missing?'NAME CHECK NEEDED':confirmed?'CONFIRMED':'READY TO CONFIRM',tone=!match||!complete||missing||seasonBlocked?'amber':confirmed?'green':'blue';
    const sc=m?.season_check||{},seasonNotice=!match?'':seasonState.verified
      ?`<div class="notice success" style="margin-top:12px"><strong>Season check passed.</strong> Supercoach.live showed ${cycle.season} on all 18 club pages${sc.evidence?` ("${esc(sc.evidence)}")`:''}.</div>`
      :seasonState.attested
        ?`<div class="notice" style="margin-top:12px"><strong>Season confirmed by you</strong> on ${fmtDate(sc.attestedAt)}. Supercoach.live didn't label the season, so PEGS couldn't check it automatically.</div>`
        :`<div class="notice amber" style="margin-top:12px"><strong>PEGS couldn't confirm these are ${cycle.season} prices.</strong> ${sc.method==='unverified'?'Supercoach.live did not label the season on its club pages (or the supercoach-sync Edge Function is older than v14.9.1).':'This list was captured before PEGS checked the season.'} If SuperCoach hasn't published ${cycle.season} prices yet, discard this capture and capture again once they're out.
          <label class="season-attest"><input type="checkbox" id="attest-player-master-season"> <span>I've checked SuperCoach and these are the official ${cycle.season} ${esc(phase)} prices.</span></label></div>`;
    const missingPreview=match?seasonNotice+playerNameCheckHtml(m):'';
    return `<section class="card card-pad player-master-gate"><div class="section-title"><div><span class="eyebrow">Required before roster window</span><h3>${esc(phase)} SuperCoach master list</h3><p>Capture the complete current SuperCoach player universe first. PEGS compares it with every official franchise roster and marks each SuperCoach player as <strong>LISTED</strong> or <strong>UNLISTED</strong>. This same confirmed snapshot supplies renewal prices/positions and later becomes the basis of the draft pool.</p><p class="name-check-note" style="margin-top:6px">PEGS first checks that Supercoach.live is showing ${cycle.season} prices. If it's still showing last season, the capture stops and your current list is left as it is.</p></div><span class="badge ${tone}">${status}</span></div>
      <div class="admin-kpi-strip"><div><span>SC players</span><strong>${total||'—'}</strong></div><div><span>Listed</span><strong>${match?listed:'—'}</strong></div><div><span>Unlisted</span><strong>${match?unlisted:'—'}</strong></div><div><span>AFL clubs</span><strong>${match?`${Number(m?.club_count||0)}/18`:'—'}</strong></div></div>
      ${match?`<div class="notice ${complete?'success':'danger'}" style="margin-top:14px"><strong>${complete?'Full list captured':'Capture incomplete'}.</strong> ${complete?`${total} valid priced players across all 18 clubs · captured ${fmtDate(m.captured_at)}.`:`${Number(m?.club_count||0)}/18 clubs captured. Refresh before opening the window.`}</div>`:'<div class="notice" style="margin-top:14px"><strong>No current list has been captured for this roster period.</strong> The roster window remains locked.</div>'}
      ${missingPreview}
      <div class="button-row"><button class="secondary-button" id="refresh-player-master">${match?`Refresh ${cycle.season} SuperCoach list`:`Capture ${cycle.season} SuperCoach list`}</button><button class="primary-button" id="confirm-player-master" ${complete&&!missing&&seasonState.ok?'':'disabled'} title="${seasonBlocked?'Confirm the season first':missing?'Resolve every name in the name check first':''}">${confirmed?'Confirmed':seasonBlocked?'Season not verified':missing?`Resolve ${missing} name${missing===1?'':'s'} to confirm`:'Confirm list & open roster window'}</button>${match&&!confirmed?'<button class="link-button" id="discard-player-master">Discard this capture</button>':''}</div>
      <div class="notice" style="margin-top:14px"><strong>Draft-pool rule:</strong> PEGS will not scrape a different list before the draft. When this roster window closes, approved delistings/elevations/trades are applied to this confirmed master list and every player still marked UNLISTED becomes the frozen draft pool.</div></section>`;
  }

  function rosterWindowOfficialReadiness(){
    const official=effectiveRosters(),cycle=rosterCycleState(),target=Number(cycle.season||currentSeason()),preseason=String(cycle.phase||'').startsWith('PRESEASON'),illegal=(D.teams||[]).filter(t=>!rosterIsLegal(official[t.key]||[])),expired=preseason?(D.teams||[]).flatMap(t=>(official[t.key]||[]).filter(r=>String(r.contract||'').toLowerCase()==='main'&&Number(r.contractEnd||0)>0&&Number(r.contractEnd)<=target).map(r=>({teamKey:t.key,owner:t.owner,player:r.player,contractEnd:Number(r.contractEnd||0)}))):[];
    return {official,illegal,expired,ready:illegal.length===0&&expired.length===0};
  }
  const LATE_ADDITION_PHASES=['PRESEASON_WINDOW_OPEN','PRESEASON_DRAFT','ROOKIE_DRAFT','MIDSEASON_WINDOW_OPEN','MIDSEASON_DRAFT'];
  async function fetchSuperCoachPlayers(season,onProgress=()=>{}){
    const fn=CONFIG.liveScoreFunction||'supercoach-sync',base=CONFIG.supabaseUrl.replace(/\/$/,'')+`/functions/v1/${fn}`,headers={apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+await commissionerAccessToken()};
    const out=[];let clubs=0;
    for(let i=0;i<AFL_TEAMS.length;i++){
      const [code]=AFL_TEAMS[i];onProgress(i,code);
      const r=await fetch(`${base}?mode=pool&team=${encodeURIComponent(code)}`,{headers});if(!r.ok)throw new Error(`${code} SuperCoach player list failed: ${await r.text()}`);
      const x=await r.json(),found=x.sourceSeason==null?null:Number(x.sourceSeason);
      if(found!==null&&found!==Number(season))throw new Error(`Supercoach.live is showing ${found}, not ${season}. Nothing was changed.`);
      clubs++;out.push(...(Array.isArray(x.players)?x.players:[]));
    }
    return {clubs,players:out};
  }
  // New players only: anyone already on the confirmed list (by name, either
  // spelling) or on a PEGS list is left exactly as it is.
  function lateAdditionsFrom(master,fresh){
    const known=new Set();for(const p of master?.players||[]){known.add(canonicalPlayerName(p.player));if(p.scName)known.add(canonicalPlayerName(p.scName));}
    for(const p of Object.values(effectiveRosters()).flat())known.add(canonicalPlayerName(p.player));
    const onList=rosteredNameMatcher(),seen=new Set(),adds=[];
    for(const p of fresh){const key=canonicalPlayerName(p.player),club=normalizeAflCode(p.club)||String(p.club||'').toUpperCase();
      if(!key||known.has(key)||onList.has(p.player,club)||seen.has(key)||!Number(p.price||0)||!p.position)continue;seen.add(key);
      adds.push({player:String(p.player).trim(),club,position:String(p.position).toUpperCase(),price:Number(p.price),startPrice:Number(p.startPrice||p.price||0),average:Number(p.average||0),gamesPlayed:p.gamesPlayed==null?null:Number(p.gamesPlayed),source:'Supercoach.live',lateAddition:true,addedAt:new Date().toISOString(),listed:false,listingStatus:'UNLISTED'});}
    return adds.sort((a,b)=>a.player.localeCompare(b.player));
  }
  function lateAdditionsCardHtml(){
    const cycle=rosterCycleState();if(!LATE_ADDITION_PHASES.includes(cycle.phase))return '';
    const m=getPlayerMaster(),log=Array.isArray(m?.late_additions)?m.late_additions:[],last=log[log.length-1],added=(m?.players||[]).filter(p=>p.lateAddition);
    return `<section class="card card-pad late-additions-card"><div class="section-title"><div><span class="eyebrow">AFL lists finalised late</span><h3>Late AFL list additions</h3><p>Clubs add players (such as train-on players) close to the season. This checks SuperCoach for players who weren't on the confirmed list and adds only them to the list and the draft pool. Prices, positions and every move already made stay exactly as they are.</p></div><span class="badge">${added.length} added</span></div>${last?`<p class="muted-copy">Last checked ${fmtDate(last.at)}: ${last.added?`${last.added} new player${last.added===1?'':'s'} added`:'no new players'}.</p>`:''}<div class="button-row"><button class="secondary-button" id="check-late-additions">Check SuperCoach for new players</button></div></section>`;
  }
  function retiredRosterPlayers(){
    const cycle=rosterCycleState(),phase=rosterCyclePhaseWindow(cycle.phase);if(!phase)return [];
    const r=playerMasterReadiness(phase,cycle.season);if(!r.match||!r.master)return [];
    const gone=normalizedPlayerIdentity(r.master.identity).notOnList,rosters=effectiveRosters(),out=[];
    for(const t of D.teams||[]){const players=(rosters[t.key]||[]).filter(p=>gone[canonicalPlayerName(p.player)]).map(p=>p.player);if(players.length)out.push({teamKey:t.key,owner:t.owner,players});}
    return out;
  }
  function retiredRosterHtml(){
    const groups=retiredRosterPlayers();if(!groups.length)return '';
    const count=groups.reduce((n,g)=>n+g.players.length,0);
    return `<section class="notice amber retired-players"><div><strong>${count} rostered player${count===1?' is':'s are'} no longer on an AFL list.</strong> Players who retire (or are delisted by their club) are delisted from PEGS. Confirm before closing the window.</div><ul class="diff-list">${groups.map(g=>`<li class="remove">${esc(g.owner)}: ${esc(g.players.join(', '))}</li>`).join('')}</ul><div class="button-row"><button class="secondary-button" id="delist-retired-players" type="button">Review and delist</button></div></section>`;
  }
  function rosterWindowLeagueReadinessHtml(){
    const {official,illegal:officialIllegal,expired}=rosterWindowOfficialReadiness();
    const cards=(D.teams||[]).map(t=>{
      const currentRows=official[t.key]||[],ctx=plannerContext(t.key,{includePreview:false}),currentLegal=rosterIsLegal(currentRows),projectedLegal=ctx.legal,pending=ctx.included.length,issues=plannerIssueList(ctx.projectedRows);
      return `<article class="cycle-readiness-team ${currentLegal?'is-ready':'is-review'}"><div class="cycle-readiness-team-head">${teamIdentity(t.key,'sm')}<div><strong>${esc(t.name)}</strong><small>${esc(t.owner)}</small></div><span class="badge ${currentLegal?'green':'red'}">${currentLegal?'OFFICIAL LEGAL':'OFFICIAL REVIEW'}</span></div><div class="cycle-readiness-team-meta"><span>Pending included <b>${pending}</b></span><span>Projected <b class="${projectedLegal?'planner-good':'planner-bad'}">${projectedLegal?'LEGAL':'REVIEW'}</b></span></div>${!projectedLegal&&issues.length?`<small class="cycle-readiness-issues">${esc(issues.join(' · '))}</small>`:''}</article>`;
    }).join('');
    return `<section class="cycle-league-readiness"><div class="section-title"><div><span class="eyebrow">League readiness</span><h3>Official and projected roster check</h3><p>Projected includes trades already accepted by both coaches, Interchange Requests waiting for approval, and automatic expiry of any remaining Rookie contracts in the preseason window. Every <strong>official</strong> roster must be legal and every expired Main contract must be renewed or removed before the window can close.</p></div><span class="badge ${officialIllegal.length||expired.length?'amber':'green'}">${officialIllegal.length||expired.length?`${officialIllegal.length+expired.length} TO REVIEW`:'ALL OFFICIAL ROSTERS READY'}</span></div><div class="cycle-readiness-grid">${cards}</div></section>`;
  }
  function rosterCycleStatusCopy(cycle=rosterCycleState()){
    const setup=getSeasonSetup(),mid=midSeasonDraftRound(setup.midSeasonDraftAfterRound,setup.pegsRegularRounds);
    if(cycle.phase==='PRESEASON_LIST_PENDING')return 'The roster window is locked until the Commissioner captures and confirms the full current SuperCoach player list. Every player is then marked LISTED or UNLISTED against the official PEGS rosters.';
    if(cycle.phase==='PRESEASON_WINDOW_OPEN')return 'The confirmed SuperCoach list supplies current prices and positions for renewal/elevation decisions. Every expired Main contract must be renewed or removed before this window can close. Any Rookie still on a Rookie contract when this window closes is automatically delisted into the draft pool.';
    if(cycle.phase==='PRESEASON_DRAFT')return 'List management is closed. Complete the Pre-Season Draft first; the Rookie Draft opens immediately afterwards in the same order.';
    if(cycle.phase==='ROOKIE_DRAFT')return 'The Pre-Season Draft is complete. Run the Rookie Draft now; there is no mid-season Rookie Draft.';
    if(cycle.phase==='ROSTERS_LOCKED')return `Teams are locked. After Round ${mid} closes, PEGS pauses for a fresh SuperCoach player-list capture before the Mid-Season Roster Window can open.`;
    if(cycle.phase==='MIDSEASON_LIST_PENDING')return `Round ${mid} is closed and Round ${mid+1} is locked. Capture and confirm the current full SuperCoach player list before opening the Mid-Season Roster Window.`;
    if(cycle.phase==='MIDSEASON_WINDOW_OPEN')return `The scheduled break is active between Round ${mid} and Round ${mid+1}. Trades, delistings and rookie elevations are open together using the confirmed mid-season SuperCoach list.`;
    if(cycle.phase==='MIDSEASON_DRAFT')return `The Mid-Season Roster Window is closed. Complete the Mid-Season Draft before Round ${mid+1} can proceed.`;
    if(cycle.phase==='POST_MIDSEASON_LOCKED')return 'The Mid-Season Draft is complete. Rosters are locked for the remainder of the regular season.';
    if(cycle.phase==='FINALS')return 'The final Top 4 is locked and all roster movement remains closed throughout the finals.';
    return 'PEGS manages roster access from one competition phase.';
  }
  function renderCommissionerControls(){
    clearInteractionDraft();
    const ds=getDraftState(); let panel='';
    if(commissionerTab==='today'){panel=todayPanelHtml();}
    else if(commissionerTab==='players'){panel=playersPanelHtml();}
    else if(commissionerTab==='activity'){panel=activityPanelHtml();}
    else if(commissionerTab==='close'){panel=seasonClosePanelHtml();}
    else if(commissionerTab==='scores'){
      const stored=getSeasonSetup(),completedSetup=!stored?.active&&String(stored?.status||'').toUpperCase()==='COMPLETE'?stored:null,active=activeSeasonSetup();
      if(!active){
        const completedYear=Number(completedSetup?.season||D.meta.season||2026),completedRound=Number(completedSetup?.completedThroughRound||D.meta.completedThroughRound||D.meta.currentRound||23),premierKey=completedSetup?.premier||D.meta.premier,nextYear=completedYear+1;
        panel=`<div class="admin-section-hero"><div><span class="eyebrow">Round control</span><h3>${completedYear} season complete</h3><p>Scoring is closed and locked in history. The next scoring round cannot open until ${nextYear} Season Setup is verified and activated.</p></div><span class="badge green">SEASON CLOSED</span></div>
        ${roundPhaseStrip(completedSetup||legacySeasonSetup())}
        <div class="admin-kpi-strip"><div><span>Completed season</span><strong>${completedYear}</strong></div><div><span>Completed through</span><strong>R${completedRound}</strong></div><div><span>Premier</span><strong>${premierKey?esc(team(premierKey).name):'Recorded'}</strong></div><div><span>Next action</span><strong>${nextYear} setup</strong></div></div>
        <div class="season-close-card complete"><div class="season-close-icon">✓</div><div><span class="eyebrow">Season archived</span><h3>${completedYear} is closed</h3><p>Round scores, finals and the premiership remain in history. Continue directly into the next season setup when you are ready.</p></div><button class="primary-button" id="go-season-setup">Set up ${nextYear}</button></div>`;
      }else{
        const round=effectiveCurrentRound(),keys=D.teams.map(t=>t.key),defaultTeam=keys[0],feed=getLiveFeed(),expected=Number(feed.expectedGameCount||0),matched=Number(feed.matchedGameCount||feed.games?.length||0),completed=Number(feed.completedGameCount||0),feedIsCurrent=Number(feed.season)===currentSeason()&&Number(feed.round)===round,ready=feedIsCurrent&&expected>0&&matched>=expected&&completed>=expected,counted=topPlayersForRound(round),finalized=roundFinalized(round),f=finalsConfig(active),grandFinalDone=Boolean(roundFinalized(f.grandFinalRound))&&Number(active.completedThroughRound||0)>=Number(f.grandFinalRound),regular=Number(active.pegsRegularRounds||20),midAfter=Number(active.midSeasonDraftAfterRound||midSeasonDraftRound(null,regular)),cycle=rosterCycleState(),midBreak=Number(cycle.season)===Number(active.season)&&['MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN','MIDSEASON_DRAFT'].includes(cycle.phase);
        if(grandFinalDone){
          const bracket=calculatedFinalsBracket(active),gf=bracket?.gf,result=gf?.home&&gf?.away?finalsResult(f.grandFinalRound,gf.home,gf.away):null;
          panel=`<div class="admin-section-hero"><div><span class="eyebrow">Round control</span><h3>Grand Final complete</h3><p>The final scoring round is locked. Review the premiership result, then formally close ${currentSeason()} to unlock ${currentSeason()+1} Season Setup.</p></div><span class="badge green">READY TO CLOSE</span></div>
          ${roundPhaseStrip(active)}
          <div class="admin-kpi-strip"><div><span>Season</span><strong>${currentSeason()}</strong></div><div><span>Grand Final</span><strong>R${f.grandFinalRound}</strong></div><div><span>Premier</span><strong>${result?.winner?esc(team(result.winner).name):'Confirm result'}</strong></div><div><span>Next season</span><strong>${currentSeason()+1}</strong></div></div>
          <div class="season-close-card"><div class="season-close-icon">🏆</div><div><span class="eyebrow">Final season action</span><h3>Close ${currentSeason()} season</h3><p>Closing the season marks it COMPLETE, preserves the final ladder and finals result, and takes you straight to ${currentSeason()+1} Season Setup. This does not create another archive—the Grand Final archive already exists.</p></div><button class="primary-button close-season-button" id="close-current-season" ${result?.winner?'':'disabled'}>Close ${currentSeason()} season</button></div>`;
        }else if(midBreak){
          const listPending=cycle.phase==='MIDSEASON_LIST_PENDING',windowOpen=cycle.phase==='MIDSEASON_WINDOW_OPEN',nextRound=midAfter+1;
          panel=`<div class="admin-section-hero"><div><span class="eyebrow">Mid-season roster break</span><h3>${listPending?'SuperCoach List Required':windowOpen?'Roster Window Open':'Mid-Season Draft Required'}</h3><p>Round ${midAfter} is closed. Round ${nextRound} is intentionally locked until the current SuperCoach list is confirmed, list management is completed and the Mid-Season Draft ends.</p></div><span class="badge ${windowOpen?'green':'amber'}">${listPending?'PLAYER LIST REQUIRED':windowOpen?'LIST MANAGEMENT OPEN':'DRAFT NEXT'}</span></div>
          ${roundPhaseStrip(active)}
          <div class="admin-kpi-strip"><div><span>Season</span><strong>${currentSeason()}</strong></div><div><span>Last round closed</span><strong>R${midAfter}</strong></div><div><span>Next scoring round</span><strong>R${nextRound} · LOCKED</strong></div><div><span>Roster phase</span><strong>${listPending?'SC LIST':windowOpen?'WINDOW OPEN':'DRAFT'}</strong></div></div>
          <div class="midseason-break-card"><div class="midseason-break-icon">↔</div><div><span class="eyebrow">Between-round roster period</span><h3>${listPending?'Confirm current SuperCoach list':windowOpen?'Complete list management':'Complete the Mid-Season Draft'}</h3><p>${listPending?'Capture all 18 AFL clubs and confirm the LISTED / UNLISTED player universe before any mid-season roster requests open.':windowOpen?'Trades, delistings and rookie elevations are available together. Close the roster window when teams have finished their moves.':'The list window is closed and the reconciled draft pool is frozen. End the Mid-Season Draft to capture the new scoring rosters and unlock the next round.'}</p></div><button class="primary-button" id="go-roster-cycle-from-round">${listPending?'Open Player List Step':windowOpen?'Manage Roster Window':'Open Draft Step'}</button></div>`;
        }else{
          const specialFinalRegular=Number(round)===regular,grandFinal=Number(round)===Number(f.grandFinalRound);
          panel=`<div class="admin-section-hero"><div><span class="eyebrow">Round workflow</span><h3>${esc(roundLabel(round))}</h3><p>One round at a time: sync the AFL feed, review the matchups, then finalise. PEGS archives the round automatically when it closes.</p></div><span class="badge ${finalized?'green':ready?'green':feedIsCurrent?'amber':'neutral'}">${finalized?'FINALISED':ready?'READY TO CLOSE':feedIsCurrent?'LIVE / INCOMPLETE':'NOT SYNCED'}</span></div>
          ${roundPhaseStrip(active)}
          <div class="admin-kpi-strip"><div><span>Season</span><strong>${currentSeason()}</strong></div><div><span>PEGS scores counted</span><strong>${counted}</strong></div><div><span>AFL games loaded</span><strong>${expected?`${matched}/${expected}`:'—'}</strong></div><div><span>Games final</span><strong>${expected?`${completed}/${expected}`:'—'}</strong></div></div>
          <div class="admin-workflow round-control-workflow">
            <article class="admin-step"><span class="admin-step-number">1</span><div><span class="eyebrow">Sync</span><h3>Refresh live scores</h3><p>Pull current SuperCoach scores, game status and team-list information for this round.</p>${liveFeedSummary()}<div class="button-row"><button class="primary-button" id="sync-live-feed">Sync live scores now</button></div></div></article>
            <article class="admin-step"><span class="admin-step-number">2</span><div><span class="eyebrow">Review</span><h3>Check every matchup</h3><p>Review the live head-to-head scores. Commissioner score corrections remain on the Matchups page when required.</p><div class="button-row"><button class="secondary-button" id="open-matchups-from-admin">Open Matchups & score editor</button></div></div></article>
            <article class="admin-step ${ready?'ready':''}"><span class="admin-step-number">3</span><div><span class="eyebrow">Close round</span><h3>Finalise ${esc(roundLabel(round))}</h3><p>${ready?(specialFinalRegular?'All AFL games are final. Closing this round also locks the final ladder Top 4 and creates the finals bracket automatically.':grandFinal?'All AFL games are final. Closing the Grand Final records the premiership and reveals the separate Close Season action.':'All AFL games are final. Closing stores the official results, advances the competition and creates the round archive.'):'PEGS blocks normal finalisation until every configured AFL game is retrieved and final.'}</p><div class="button-row"><button class="primary-button" id="finalise-current-round" ${finalized?'disabled':''}>${finalized?'Round already finalised':`Finalise ${esc(roundLabel(round))}`}</button></div><details class="admin-details"><summary>Emergency finalisation</summary><div class="notice danger"><strong>Use only when the provider cannot complete the round.</strong> This bypasses the AFL-game completion check but still creates the official result and round archive.</div><div class="button-row"><button class="secondary-button danger-button" id="force-finalise-current-round" ${finalized?'disabled':''}>Finalise anyway</button></div></details></div></article>
          </div>
          <details class="admin-details admin-advanced" style="margin-top:16px"><summary>Advanced · correct player selection status</summary><div class="notice" style="margin-top:12px"><strong>Selection status only.</strong> Use this when the provider incorrectly marks a player selected or OUT. Official score corrections belong in Matchups.</div><div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="comm-round">Round</label><select class="select" id="comm-round">${(activeSeasonSetup()?.rounds||Object.keys(D.roundSchedule).map(r=>({round:Number(r)}))).map(x=>`<option value="${x.round}" ${Number(x.round)===round?'selected':''}>Round ${x.round}</option>`).join('')}</select></div><div class="field-group"><label for="comm-team">Team</label><select class="select" id="comm-team">${keys.map(k=>`<option value="${k}">${esc(team(k).name)}</option>`).join('')}</select></div><div class="field-group"><label for="comm-player">Player</label><select class="select" id="comm-player">${teamRoundPlayers(round,defaultTeam).map(p=>`<option value="${esc(p.player)}">${esc(p.player)}</option>`).join('')}</select></div><div class="field-group"><label for="comm-selection">Selection override</label><select class="select" id="comm-selection"><option value="">Use live feed</option><option value="SELECTED">Force selected</option><option value="OUT">Force OUT (projects 0)</option></select></div></div><div class="button-row"><button class="secondary-button" id="save-selection-override">Save override</button><button class="secondary-button" id="clear-selection-override">Use feed again</button></div></details>`;
        }
      }
    } else if(commissionerTab==='season'){
      const existing=localStorage.getItem(SEASON_SETUP_KEY)?getSeasonSetup():null,completedExisting=existing&&!existing.active&&String(existing.status||'').toUpperCase()==='COMPLETE',saved=completedExisting?newSeasonTemplate(existing):(existing||newSeasonTemplate()),pegsCsv=pegsFixtureCsv(saved.pegsFixtures||[]),verification=seasonFixtureVerified(saved),readiness=seasonActivationReadiness(saved,saved.pegsFixtures||[]),activationReady=readiness.structure&&readiness.roster&&readiness.afl&&readiness.pegs&&readiness.finals,regular=Number(saved.pegsRegularRounds||20),mid=midSeasonDraftRound(saved.midSeasonDraftAfterRound,regular),midOptions=Array.from({length:Math.max(1,regular-1)},(_,i)=>i+1).map(r=>`<option value="${r}" ${r===mid?'selected':''}>After Round ${r}</option>`).join('');
      panel=`<div class="admin-section-hero"><div><span class="eyebrow">Season setup</span><h3>${Number(saved.season)} competition</h3><p>Define the season structure once. Finals are always the three rounds immediately after the regular H2H season, and the final ladder Top 4 qualify automatically.</p></div><span class="badge ${saved.active?'green':activationReady?'green':verification?'amber':'neutral'}">${saved.active?'ACTIVE':activationReady?'READY TO ACTIVATE':verification?'FIXTURE CONFIRMED':'SETUP'}</span></div>
      <div class="season-setup-overview"><span>1 · Structure</span><span>2 · AFL fixture</span><span>3 · PEGS fixture</span><span>4 · Activate</span></div>
      <div class="admin-workflow compact-workflow">
        <article class="admin-step"><span class="admin-step-number">1</span><div><span class="eyebrow">Season structure</span><h3>Choose the H2H length & roster break</h3><p>Finals are calculated automatically as the next three rounds. The mid-season break controls the only in-season roster window and draft.</p><div class="form-grid season-basics-grid" style="margin-top:14px"><div class="field-group"><label for="season-year">Season</label><input class="search-input" id="season-year" type="number" value="${Number(saved.season)}"></div><div class="field-group"><label for="season-regular-rounds">Regular H2H rounds</label><input class="search-input" id="season-regular-rounds" type="number" min="4" max="40" value="${regular}"></div><div class="field-group"><label for="season-mid-draft-round">Mid-Season Roster Break</label><select class="select" id="season-mid-draft-round">${midOptions}</select><small>Begins after this round is closed.</small></div></div><div id="season-structure-preview" style="margin-top:16px">${seasonStructurePreview(saved)}</div><details class="admin-details" style="margin-top:12px"><summary>Advanced · live scoring</summary><div class="field-group" style="margin-top:12px;max-width:320px"><label for="season-live-enabled">Live scoring</label><select class="select" id="season-live-enabled"><option value="1" ${saved.liveScoringEnabled!==false?'selected':''}>Enabled</option><option value="0" ${saved.liveScoringEnabled===false?'selected':''}>Disabled</option></select></div></details></div></article>
        <article class="admin-step ${verification?'ready':''}"><span class="admin-step-number">2</span><div><span class="eyebrow">AFL fixture</span><h3>Retrieve & verify the AFL schedule</h3><p>This is a hard activation requirement. Successful server retrieval confirms AFL byes and determines how many PEGS player scores count in every round.</p><div class="button-row"><button class="primary-button" id="retrieve-afl-fixture">Retrieve ${Number(saved.season)} AFL fixture</button></div><div id="season-fixture-status" style="margin-top:14px">${fixtureConfirmationHtml(saved)}</div><div id="season-round-preview" style="margin-top:14px">${seasonRoundPreview(saved)}</div><details class="admin-details"><summary>Advanced · inspect / correct fixture CSV</summary><div class="field-group" style="margin-top:12px"><label for="afl-fixture-csv">AFL fixture CSV</label><textarea class="setup-textarea" id="afl-fixture-csv" rows="7" placeholder="1,ADE,RIC\n1,COL,HAW\n2,SYD,CAR\n...">${esc(saved.aflFixtureCsv||'')}</textarea><small>Manual CSV entry can correct the retrieved data, but it cannot replace the required successful AFL fixture retrieval.</small></div><div class="button-row"><label class="secondary-button file-button" for="afl-fixture-file">Load CSV for review</label><input id="afl-fixture-file" type="file" accept=".csv,.txt,text/csv,text/plain" hidden></div><div id="opening-round-map" style="margin-top:12px">${openingRoundMappingControls(saved)}</div></details></div></article>
        <article class="admin-step"><span class="admin-step-number">3</span><div><span class="eyebrow">PEGS fixture</span><h3>Confirm the head-to-head draw</h3><p>The H2H fixture covers the regular season only. Finals are generated from the final ladder and never need to be manually appended.</p><div class="button-row"><button class="secondary-button" id="generate-pegs-fixture">Generate ${regular}-round H2H fixture</button></div><div id="pegs-fixture-preview" style="margin-top:14px">${seasonFixturePreview(saved.pegsFixtures||[])}</div><details class="admin-details"><summary>Advanced · edit PEGS fixture CSV</summary><div class="field-group" style="margin-top:12px"><label for="pegs-fixture-csv">PEGS H2H fixture CSV</label><textarea class="setup-textarea" id="pegs-fixture-csv" rows="10">${esc(pegsCsv)}</textarea><small>Format: round,home-team-key,away-team-key. Team keys: ${D.teams.map(t=>t.key).join(', ')}.</small></div></details></div></article>
        <article class="admin-step activation-step ${activationReady?'ready':''}"><span class="admin-step-number">4</span><div><span class="eyebrow">Activation gate</span><h3>${saved.active?'Season is live':'Activate only when everything is green'}</h3><p>PEGS will not activate a new season until the preseason roster cycle is complete, the AFL fixture is confirmed and the full H2H/finals structure validates.</p><div id="season-activation-status" style="margin-top:14px">${seasonActivationChecklistHtml(saved,saved.pegsFixtures||[])}</div><div class="button-row">${saved.active?'':`<button class="secondary-button" id="save-season-progress">Save setup progress</button>`}${!readiness.roster&&!saved.active?'<button class="secondary-button" id="go-roster-cycle">Manage Preseason Roster Cycle</button>':''}<button class="primary-button" id="save-season-setup" ${activationReady?'':'disabled'}>${saved.active?'Save active season settings':'Activate season'}</button></div>${saved.active?'<details class="admin-details"><summary>Advanced · deactivate active season</summary><div class="notice danger" style="margin-top:12px"><strong>Use with care.</strong> Deactivation returns PEGS to the last completed season until another season is activated.</div><div class="button-row"><button class="secondary-button danger-button" id="deactivate-season-setup">Deactivate season</button></div></details>':''}</div></article>
      </div>`;
    } else if(commissionerTab==='finals'){
      const setup=activeSeasonSetup()||getSeasonSetup(),f=finalsConfig(setup),b=activeSeasonSetup()?calculatedFinalsBracket(setup):null,ladder=[...effectiveLadder()].sort((a,b)=>Number(a.position)-Number(b.position)),archived=!activeSeasonSetup()&&Boolean(D.meta.seasonComplete)?effectiveFinals():[],archivedSeeds=archived.length>=2?[archived[0]?.home,archived[0]?.away,archived[1]?.home,archived[1]?.away].filter(Boolean):null,regular=Number(setup.pegsRegularRounds||20),regularComplete=Number(setup.completedThroughRound||0)>=regular||(!activeSeasonSetup()&&Boolean(D.meta.seasonComplete)),lockedSeeds=b?.seeds||archivedSeeds||null,displaySeeds=lockedSeeds||ladder.slice(0,4).map(x=>x.team),seedSelect=(i)=>`<select class="select" id="final-seed-${i}">${D.teams.map(t=>`<option value="${t.key}" ${displaySeeds[i]===t.key?'selected':''}>${i+1}. ${esc(t.name)} · ${esc(t.owner)}</option>`).join('')}</select>`;
      const card=(label,x)=>{const hs=Number(x?.homeScore),as=Number(x?.awayScore),hasScore=Number.isFinite(hs)&&Number.isFinite(as),winner=x?.winner;return `<div class="final-card admin-final-card"><div class="final-team">${x?.home?teamIdentity(x.home,'sm'):'TBC'}${hasScore?`<strong class="final-score ${winner===x?.home?'winner-score':''}">${hs}</strong>`:''}</div><div><div class="final-round">${label}<br><small>Round ${Number(x?.round||0)}</small></div><div class="vs-dot" style="width:34px;height:34px;font-size:10px">VS</div></div><div class="final-team">${x?.away?teamIdentity(x.away,'sm'):'TBC'}${hasScore?`<strong class="final-score ${winner===x?.away?'winner-score':''}">${as}</strong>`:''}</div></div>`;};
      const displayed=b?[card('Qualifying Final',b.qf),card('Elimination Final',b.ef),card('Preliminary Final',b.pf),card('Grand Final',b.gf)].join(''):archived.length?archived.map((x,i)=>card(x.label||(['Qualifying Final','Elimination Final','Preliminary Final','Grand Final'][i]||'Final'),x)).join(''):'<div class="empty">The bracket will appear automatically after the final H2H round is closed.</div>';
      panel=`<div class="admin-section-hero"><div><span class="eyebrow">Finals control</span><h3>Automatic Top 4 finals</h3><p>No separate finals setup is required. The finals rounds follow immediately after the regular H2H season, and the ladder Top 4 lock automatically when Round ${regular} is closed.</p></div><span class="badge ${archived.length?'green':lockedSeeds?'green':regularComplete?'amber':'neutral'}">${archived.length?'COMPLETE':lockedSeeds?'TOP 4 LOCKED':regularComplete?'LOCKING TOP 4':'QUALIFICATION LIVE'}</span></div>
      <div class="finals-roadmap"><div class="finals-roadmap-card"><span>Qualification</span><strong>Top 4 after R${regular}</strong><small>${regularComplete?'Regular season complete':'Positions remain live until the round closes'}</small></div><div class="finals-roadmap-arrow">→</div><div class="finals-roadmap-card"><span>Finals Week 1</span><strong>R${f.week1Round}</strong><small>1 v 2 · 3 v 4</small></div><div class="finals-roadmap-arrow">→</div><div class="finals-roadmap-card"><span>Preliminary</span><strong>R${f.preliminaryRound}</strong><small>QF loser v EF winner</small></div><div class="finals-roadmap-arrow">→</div><div class="finals-roadmap-card grand"><span>Grand Final</span><strong>R${f.grandFinalRound}</strong><small>Premiership</small></div></div>
      <div class="section-title" style="margin-top:20px"><div><span class="eyebrow">${lockedSeeds?'Locked finalists':'Qualification'}</span><h3>${lockedSeeds?'Final ladder Top 4':'Current Top 4'}</h3></div><span class="badge ${lockedSeeds?'green':'neutral'}">${lockedSeeds?'LOCKED':'PROVISIONAL'}</span></div>
      <div class="finals-seed-grid">${displaySeeds.map((k,i)=>`<div class="finals-seed-card ${lockedSeeds?'locked':''}"><span>${i+1}</span>${teamIdentity(k,'sm')}<small>${lockedSeeds?'Final seed':'Current ladder position'}</small></div>`).join('')}</div>
      <div class="section-title" style="margin-top:22px"><div><span class="eyebrow">Bracket</span><h3>${archived.length?'Completed finals':lockedSeeds?'Finals path':'Waiting for final H2H round'}</h3></div></div><div class="finals-list">${displayed}</div>
      ${archived.length?'<div class="notice" style="margin-top:14px"><strong>Archived season:</strong> the completed 2026 finals remain locked in historical league data.</div>':`<details class="admin-details admin-advanced" style="margin-top:18px"><summary>Advanced · emergency seed override</summary><div class="notice" style="margin-top:12px"><strong>Normal process:</strong> do not use this. PEGS automatically locks the final ladder Top 4 after Round ${regular} is closed.</div><div class="form-grid" style="margin-top:14px"><div class="field-group"><label>Seed 1</label>${seedSelect(0)}</div><div class="field-group"><label>Seed 2</label>${seedSelect(1)}</div><div class="field-group"><label>Seed 3</label>${seedSelect(2)}</div><div class="field-group"><label>Seed 4</label>${seedSelect(3)}</div></div><div class="button-row"><button class="secondary-button" id="save-finals-setup">Save emergency override</button><button class="secondary-button" id="reset-finals-ladder" ${regularComplete?'':'disabled'}>Reset to final ladder Top 4</button></div></details>`}`;
    } else if(commissionerTab==='windows'){
      const cycle=rosterCycleState(),phase=cycle.phase,windowPhase=rosterCyclePhaseWindow(phase),isWindow=Boolean(windowPhase),listPending=['PRESEASON_LIST_PENDING','MIDSEASON_LIST_PENDING'].includes(phase),pending=windowPhase?rosterCyclePending(windowPhase):[],draft=getDraftState(),setup=getSeasonSetup(),mid=midSeasonDraftRound(setup.midSeasonDraftAfterRound,setup.pegsRegularRounds),nextRound=mid+1;
      const phaseTone=listPending?'amber':isWindow?'green':phase.includes('DRAFT')?'amber':'neutral',phaseBadge=listPending?'PLAYER LIST REQUIRED':isWindow?'WINDOW OPEN':phase.includes('DRAFT')?(draft.active?'DRAFT LIVE':'DRAFT NEXT'):'LOCKED';
      let action='';
      if(phase==='PRESEASON_WINDOW_OPEN')action=`<button class="primary-button" id="close-roster-window">Close Preseason Roster Window</button>`;
      else if(phase==='MIDSEASON_WINDOW_OPEN')action=`<button class="primary-button" id="close-roster-window">Close Mid-Season Roster Window</button>`;
      else if(phase==='PRESEASON_DRAFT')action=`<button class="primary-button" id="go-cycle-draft" data-draft-type="Pre-Season">Open Pre-Season Draft Control</button>`;
      else if(phase==='ROOKIE_DRAFT')action=`<button class="primary-button" id="go-cycle-draft" data-draft-type="Rookie Draft">Open Rookie Draft Control</button>`;
      else if(phase==='MIDSEASON_DRAFT')action=`<button class="primary-button" id="go-cycle-draft" data-draft-type="Mid-Season">Open Mid-Season Draft Control</button>`;
      panel=`<div class="admin-section-hero roster-cycle-hero"><div><span class="eyebrow">Roster cycle · ${cycle.season}</span><h3>${esc(rosterCyclePhaseTitle(phase))}</h3><p>${esc(rosterCycleStatusCopy(cycle))}</p></div><span class="badge ${phaseTone}">${phaseBadge}</span></div>
      ${rosterCycleTimelineHtml(cycle)}
      <div class="admin-kpi-strip roster-cycle-kpis"><div><span>Trade submissions</span><strong>${isWindow?'OPEN':'CLOSED'}</strong></div><div><span>Delistings</span><strong>${isWindow?'OPEN':'CLOSED'}</strong></div><div><span>Rookie elevations</span><strong>${isWindow?'OPEN':'CLOSED'}</strong></div><div><span>Unresolved requests</span><strong>${pending.length}</strong></div></div>
      <div class="roster-cycle-action-card ${isWindow?'open':'locked'}"><div><span class="eyebrow">Current Commissioner action</span><h3>${listPending?'Confirm the current SuperCoach player universe':isWindow?`Manage ${windowPhase} list period`:phase.includes('DRAFT')?'Complete the draft':'No roster action required'}</h3><p>${listPending?'Roster movements remain closed until a complete 18-club SuperCoach list is captured and confirmed. Once confirmed, PEGS opens the roster window and uses that exact list for current renewal prices and the eventual draft pool.':isWindow?`List management is controlled together. ${pending.length?`${pending.length} unresolved request${pending.length===1?' remains':'s remain'} before the window can close.`:'There are no unresolved requests. PEGS will also verify every official roster is legal before allowing the window to close.'}`:phase==='PRESEASON_DRAFT'?'The Rookie Draft follows immediately after the Pre-Season Draft. The season remains locked until both are complete.':phase==='ROOKIE_DRAFT'?'Complete the Rookie Draft to capture the preseason scoring roster and unlock Season activation. There is no mid-season Rookie Draft.':phase==='MIDSEASON_DRAFT'?`Round ${nextRound} stays locked until this draft is ended.`:phase==='ROSTERS_LOCKED'?`Normal scoring continues. After Round ${mid}, a fresh SuperCoach master list must be confirmed before mid-season list management opens.`:phase==='POST_MIDSEASON_LOCKED'?'No further trades, delistings or elevations are available this season.':phase==='FINALS'?'No roster changes are available during finals.':'PEGS will surface the next action automatically.'}</p>${pending.length?`<div class="notice amber"><strong>${pending.length} unresolved:</strong> approve, reject or resolve these requests before the roster window can close.</div>`:''}</div><div class="roster-cycle-action-buttons">${action}${pending.length?'<button class="secondary-button" id="go-cycle-approvals">Review requests</button>':''}</div></div>
      ${phase==='PRESEASON_LIST_PENDING'||phase==='FINALS'?seasonAveragesCardHtml(Number(cycle.season)-(phase==='FINALS'?0:1)):''}
      ${listPending?playerMasterGateHtml(cycle):(isWindow?openWindowNameCheckHtml(cycle):'')}
      ${isWindow?retiredRosterHtml()+rosterWindowLeagueReadinessHtml():''}
      ${lateAdditionsCardHtml()}
      <div class="roster-cycle-rule-grid"><article><span class="eyebrow">Preseason</span><strong>SC list → Window → Pre-Season Draft → Rookie Draft → Lock</strong><p>The current SuperCoach list is confirmed before list management opens. At window close, PEGS reconciles that same list and freezes all UNLISTED players as the draft pool.</p></article><article><span class="eyebrow">Mid-season</span><strong>Round ${mid} → SC list → Window → Mid-Season Draft → Round ${nextRound}</strong><p>A fresh current-price SuperCoach list is required at the scheduled break. There is no mid-season Rookie Draft.</p></article><article><span class="eyebrow">After mid-season</span><strong>Locked through finals</strong><p>Once the Mid-Season Draft finishes, the roster stays locked through the rest of the season and finals.</p></article></div>
      <div class="notice" style="margin-top:14px"><strong>Interchange Requests:</strong> these remain available from the Teams page under the existing Commissioner approval and roster checks; they are not part of the trade/delist/elevation list window.</div>`;
    } else if(commissionerTab==='approvals'){
      const pending=proposalCache.filter(p=>activeProposalStatus(p.status)&&p.type!=='DRAFT_PICK');
      panel=`<div class="notice"><strong>Roster request inbox:</strong> trades and Interchange Requests waiting for you are shown here. Coaches' delistings and Rookie elevations take effect straight away, so they only appear here if they were sent before v15.0.13. Requests awaiting another coach are visible for context; Commissioner action buttons appear once a request reaches Commissioner approval.</div><div class="proposal-list" style="margin-top:14px">${commissionerProposalCards(pending)}</div>`;
    } else if(commissionerTab==='draft'){
      const current=currentDraftTeam(ds),cycle=rosterCycleState(),cycleDraftType=cycle.phase==='MIDSEASON_DRAFT'?'Mid-Season':cycle.phase==='ROOKIE_DRAFT'?'Rookie Draft':cycle.phase==='PRESEASON_DRAFT'?'Pre-Season':'',defaultType=normalizedDraftType(ds.active?ds.type:(cycleDraftType||ds.type||'Pre-Season')),lifecycle=draftLifecycleReadiness(defaultType);
      const liveRec=Array.isArray(ds.picks)?ds.picks.find(p=>Number(p.pick)===Number(ds.currentPick||1)):null;
      const nextKey=nextDraftTeam(ds),over=draftIsOvertime(ds),pickNo=Number(ds.currentPick||1);
      panel=`<div class="commissioner-draft-state ${ds.active?'live':''}"><div><span class="eyebrow">Current draft status</span><h3>${ds.active?'LIVE - '+esc(ds.type||'Draft'):'Draft closed'}</h3><p>${ds.active?`${Number(ds.season||draftSeasonFor(ds.type))} · Pick ${pickNo} · ${esc(team(current).name)} · <strong id="admin-draft-countdown" class="${over?'overtime-clock':''}">${draftClockText(ds)}</strong>${liveRec&&liveRec.owner!==liveRec.originalOwner?` · slot originally ${esc(team(liveRec.originalOwner).owner)}`:''}`:'Draft order is generated automatically from the ladder rule.'}</p></div><span id="admin-draft-clock-badge" class="badge ${ds.active?(over?'amber':'red'):'neutral'}">${ds.active?(over?'OVERTIME':'3 MIN CLOCK'):'CLOSED'}</span></div>
      ${ds.active?`<div id="admin-draft-overtime-notice" class="notice danger" style="display:${over?'block':'none'};margin-top:14px"><strong>Overtime decision:</strong> ${nextKey?`Push back will promote ${esc(team(nextKey).name)} from Pick ${pickNo+1} to Pick ${pickNo}, and move ${esc(team(current).name)} back to Pick ${pickNo+1}. A new 3:00 clock starts immediately for ${esc(team(nextKey).name)}.`:'This is the final pick, so there is no later franchise to promote.'}</div>`:''}
      ${scoringLockStatusHtml()}
      <div id="draft-lifecycle-readiness" class="notice ${lifecycle.ready?'success':'amber'}" style="margin-top:12px"><strong>Roster Cycle:</strong> ${esc(lifecycle.reason)}</div>
      <div id="midseason-draft-readiness" class="notice" style="margin-top:12px;display:${defaultType==='Mid-Season'?'block':'none'}"><strong>Scheduled Mid-Season Draft:</strong> ${esc(midSeasonDraftReadiness().reason)}</div>
      <div class="form-grid" style="margin-top:16px"><div class="field-group"><label for="admin-draft-type">Draft type</label><select class="select" id="admin-draft-type" ${ds.active||cycleDraftType?'disabled':''}><option ${defaultType==='Pre-Season'?'selected':''}>Pre-Season</option><option ${defaultType==='Rookie Draft'?'selected':''}>Rookie Draft</option><option ${defaultType==='Mid-Season'?'selected':''}>Mid-Season</option></select><small>${cycleDraftType?'Controlled by the active Roster Cycle phase.':'No draft is currently due in the Roster Cycle.'}</small></div><div class="field-group"><label for="draft-pick-clock">Pick clock</label><input class="search-input" id="draft-pick-clock" value="3:00 + Commissioner overtime control" disabled></div></div>
      <div id="admin-draft-order-preview" style="margin-top:14px">${draftOrderPreviewHtml(defaultType)}</div>
      <div id="admin-draft-pool-status" style="margin-top:14px">${draftPoolStatusHtml(defaultType)}</div>
      <div class="button-row"><button class="primary-button" id="start-draft" ${ds.active||!lifecycle.ready?'disabled':''}>Start draft</button><button class="secondary-button" id="push-draft-back" ${ds.active&&over&&nextKey?'':'disabled'}>Push overdue pick back 1</button><button class="secondary-button" id="end-draft" ${ds.active?'':'disabled'}>End draft</button></div>
      ${(ds.reorders||[]).length?`<div class="notice" style="margin-top:14px"><strong>Overtime reorder history:</strong><br>${[...(ds.reorders||[])].slice(-5).reverse().map(r=>`Pick ${Number(r.pick)}: ${esc(team(r.promotedTeam).name)} promoted; ${esc(team(r.lateTeam).name)} moved to Pick ${Number(r.pushedTo||Number(r.pick)+1)} · ${fmtDate(r.timestamp)}`).join('<br>')}</div>`:''}
      <div class="notice success" style="margin-top:18px"><strong>No draft approval inbox.</strong> A coach's selection is validated against current ownership, frozen price, salary caps, list size and positional rules when they confirm the pick. If every rule passes, the player is added immediately and the next franchise goes on the clock.</div>`;
    } else if(commissionerTab==='accounts'){
      const rows=D.teams.map(t=>{const a=teamAccountsCache.find(x=>x.teamKey===t.key)||{};return `<tr><td>${teamIdentity(t.key,'sm')}</td><td><strong>${esc(t.owner)}</strong></td><td><code>${esc(a.username||String(t.owner).toLowerCase())}</code></td><td><span class="badge ${a.provisioned&&a.active!==false?'green':'amber'}">${a.provisioned&&a.active!==false?'ACTIVE':'NOT PROVISIONED'}</span></td><td><button class="secondary-button compact-button" data-reset-team-password="${t.key}">${a.provisioned?'Reset password':'Create account'}</button></td></tr>`;}).join('');
      panel=`<div class="notice"><strong>12 franchise logins:</strong> each coach account is permanently tied to one team. Passwords are not displayed by the server after creation/reset; a coach may optionally remember their own password in their browser on that device.</div><div class="button-row" style="margin-top:14px"><button class="primary-button" id="provision-team-accounts">Provision missing team accounts</button><button class="secondary-button" id="reload-team-accounts">Refresh status</button></div><div id="team-credential-output" style="margin-top:14px">${teamCredentialCache.length?credentialsTable(teamCredentialCache):''}</div><div class="table-wrap" style="margin-top:16px"><table class="data-table"><thead><tr><th>Franchise</th><th>Coach</th><th>Username</th><th>Status</th><th>Password</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    } else if(commissionerTab==='backups'){
      const latest=backupCache[0],lastRound=backupCache.filter(x=>String(x.reason||'').toUpperCase()==='ROUND_FINALIZED').sort((a,b)=>Number(b.round||0)-Number(a.round||0))[0];
      const rows=backupCache.slice(0,100).map(b=>{const reason=String(b.reason||'').toUpperCase(),kind=reason==='ROUND_FINALIZED'?'Round closed':reason==='MANUAL'?'Manual':reason==='AUTO_BEFORE_CHANGE'?'Automatic':reason==='PRE_RESTORE'?'Safety copy':'Archive';return `<tr><td><strong>${fmtDate(b.created_at)}</strong><small class="table-subline">#${b.id}</small></td><td><span class="badge ${reason==='ROUND_FINALIZED'?'green':'neutral'}">${kind}</span></td><td>${b.season||'—'}${b.round?` · R${b.round}`:''}</td><td>${esc(b.label||'Restore point')}</td><td><div class="backup-actions"><button class="secondary-button compact-button" data-backup-excel="${b.id}">Download</button><button class="secondary-button compact-button danger-button" data-backup-restore="${b.id}">Restore</button></div></td></tr>`;}).join('');
      const audit=auditCache.slice(0,20).map(a=>`<div class="audit-row"><time>${fmtDate(a.created_at)}</time><strong>${esc(a.action)}</strong><span>${esc(a.actor_team||a.actor_role||'')}</span><small>${esc(a.entity_type||'')} ${esc(a.entity_id||'')}</small></div>`).join('');
      panel=`<div class="admin-section-hero"><div><span class="eyebrow">Data & recovery</span><h3>Restore points</h3><p>PEGS saves a restore point automatically before every official change (the latest 30 are kept) and whenever a round is finalised. You can add your own at any time. Any restore point can be downloaded to Excel or restored.</p></div><span class="badge green">AUTOMATIC</span></div>
      <div class="admin-kpi-strip"><div><span>Latest restore point</span><strong>${latest?fmtDate(latest.created_at):'None'}</strong></div><div><span>Restore points</span><strong>${backupCache.length}</strong></div><div><span>Last closed round</span><strong>${lastRound?`R${lastRound.round}`:'—'}</strong></div><div><span>Download format</span><strong>Excel</strong></div></div>
      <div class="recovery-action-grid single-action-grid"><article class="recovery-action-card primary"><span class="eyebrow">Manual checkpoint</span><h3>Create a restore point</h3><p>Save the league as it is now, with a name you choose. Optional – PEGS already saves one before every official change.</p><button class="primary-button" id="create-manual-backup">Create a restore point</button></article></div>
      <div class="section-title" style="margin-top:22px"><div><span class="eyebrow">All restore points</span><h3>Download or restore any point</h3></div><button class="secondary-button" id="reload-backups">Refresh</button></div><div class="notice"><strong>Restoring</strong> puts the league back to that point. PEGS saves a safety copy of the league first, and you can undo the restore straight afterwards. Team passwords are never rolled back.</div><div class="table-wrap recovery-table" style="margin-top:14px"><table class="data-table"><thead><tr><th>When</th><th>Type</th><th>Season</th><th>Restore point</th><th>Actions</th></tr></thead><tbody>${rows||'<tr><td colspan="5">No restore points yet.</td></tr>'}</tbody></table></div>${leagueFilesCardHtml()}
      <details class="admin-details" style="margin-top:18px"><summary>Recent audit activity</summary><div class="audit-list" style="margin-top:12px">${audit||'<div class="empty">No audit entries loaded.</div>'}</div></details>`;
    } else if(commissionerTab==='figureheads'){
      const overrides=getFigureheadOverrides();
      panel=`<div class="notice"><strong>Team figureheads:</strong> PEGS automatically uses each franchise's highest-averaging current SuperCoach player. The average is used only behind the scenes and is not displayed anywhere with the figurehead. You can pin a different current roster player here.</div><div class="figurehead-admin-grid">${D.teams.map(t=>{const fh=figureheadPlayer(t.key),rows=(effectiveRosters()[t.key]||[]).slice().sort((a,b)=>a.player.localeCompare(b.player));return `<div class="figurehead-admin-card"><div class="figurehead-admin-identity">${figurehead(t.key,'md')}<div><strong>${esc(t.name)}</strong><span>${esc(fh.player)}</span><small>${fh.manual?'Commissioner override':'Automatic figurehead'}</small></div></div><div class="field-group"><label for="figurehead-${t.key}">Figurehead</label><select class="select" id="figurehead-${t.key}" data-figurehead-select="${t.key}"><option value="">Automatic · highest average</option>${rows.map(p=>`<option value="${esc(p.player)}" ${canonicalPlayerName(overrides[t.key]||'')===canonicalPlayerName(p.player)?'selected':''}>${esc(p.player)}</option>`).join('')}</select></div></div>`;}).join('')}</div>`;
    } else {
      panel=`<div class="notice"><strong>Commissioner section unavailable.</strong> Choose another control-centre tab.</div>`;
    }
    const ccNav=commissionerTabs(),keepMainScroll=commissionerContent.querySelector('.cc-main')?.scrollTop||0,sameTab=commissionerContent.dataset.tab===commissionerTab;
    commissionerContent.innerHTML=`<div class="commissioner-body cc-layout">${ccNav.picker}${ccNav.nav}<div class="cc-main" tabindex="0" role="region" aria-label="${esc(ccNav.label)}"><div class="admin-panel">${panel}</div></div></div>`;
    commissionerContent.dataset.tab=commissionerTab;
    const ccMain=commissionerContent.querySelector('.cc-main');if(ccMain)ccMain.scrollTop=sameTab?keepMainScroll:0;
    {const layout=commissionerContent.querySelector('.cc-layout'),pick=commissionerContent.querySelector('#cc-section-picker');
     const setOpen=open=>{layout.classList.toggle('nav-open',open);pick.setAttribute('aria-expanded',String(open));if(open)commissionerContent.querySelector('.cc-nav-item.active')?.focus();};
     pick?.addEventListener('click',()=>setOpen(!layout.classList.contains('nav-open')));
     layout?.addEventListener('keydown',e=>{if(e.key==='Escape'&&layout.classList.contains('nav-open')){e.preventDefault();e.stopPropagation();setOpen(false);pick.focus();}});}
    if(commissionerTab==='today')bindTodayPanel();
    if(commissionerTab==='players')bindPlayersPanel();
    if(commissionerTab==='activity')bindActivityPanel();
    if(commissionerTab==='close')bindSeasonClosePanel();
    document.querySelectorAll('[data-admin-tab]').forEach(btn=>btn.addEventListener('click',async()=>{commissionerTab=btn.dataset.adminTab;if(commissionerTab==='accounts')await loadTeamAccounts();if(commissionerTab==='backups'){await Promise.all([syncBackups(),syncAudit()]);}if(commissionerTab==='activity'){activityState={...activityState,rows:[],done:false,error:false};}if(commissionerTab==='today'){healthCache=null;}renderCommissionerControls();}));
    document.getElementById('commissioner-logout')?.addEventListener('click',()=>{teamCredentialCache=[];clearCommissionerSession();healthCache=null;if(!teamLoggedIn())clearLeagueCache();dismissDialog(commissionerDialog);toast(`Commissioner logged out.${teamLoggedIn()?' Team Login remains active.':''}`);enforceAccessAfterLogout('Commissioner logged out. Log in to re-enter PEGS.');});
    document.querySelectorAll('[data-proposal-approve]').forEach(btn=>btn.addEventListener('click',()=>void approveProposal(btn.dataset.proposalApprove)));
    document.querySelectorAll('[data-proposal-reject]').forEach(btn=>btn.addEventListener('click',()=>void rejectProposal(btn.dataset.proposalReject)));

    if(commissionerTab==='scores'){
      document.getElementById('sync-live-feed')?.addEventListener('click',()=>void syncLiveProvider(true));
      document.getElementById('sync-opening-feed')?.addEventListener('click',()=>void syncLiveProvider(true,0));
      document.getElementById('capture-opening-bank')?.addEventListener('click',()=>captureOpeningRoundBank());
      document.getElementById('finalise-current-round')?.addEventListener('click',()=>void finalizeRound(effectiveCurrentRound(),false));
      document.getElementById('force-finalise-current-round')?.addEventListener('click',()=>void finalizeRound(effectiveCurrentRound(),true));
      document.getElementById('go-season-setup')?.addEventListener('click',()=>{commissionerTab='season';renderCommissionerControls();});
      document.getElementById('close-current-season')?.addEventListener('click',()=>void closeCurrentSeason());
      document.getElementById('go-roster-cycle-from-round')?.addEventListener('click',()=>{const c=rosterCycleState();commissionerTab=c.phase==='MIDSEASON_DRAFT'?'draft':'windows';renderCommissionerControls();if(c.phase==='MIDSEASON_DRAFT'){const el=document.getElementById('admin-draft-type');if(el){el.value='Mid-Season';el.dispatchEvent(new Event('change',{bubbles:true}));}}});
      const roundEl=document.getElementById('comm-round'),teamEl=document.getElementById('comm-team'),playerEl=document.getElementById('comm-player'),selectionEl=document.getElementById('comm-selection');
      if(roundEl&&teamEl&&playerEl&&selectionEl){
        const load=()=>{selectionEl.value=selectionOverride(Number(roundEl.value),teamEl.value,playerEl.value)||'';};
        const refreshPlayers=()=>{const rd=Number(roundEl.value),key=teamEl.value;playerEl.innerHTML=teamRoundPlayers(rd,key).map(p=>`<option value="${esc(p.player)}">${esc(p.player)}${p.scoreSource==='Opening Round banked'?' · OR bank':''}</option>`).join('');load();};
        const refreshTeams=()=>{teamEl.innerHTML=D.teams.map(t=>`<option value="${t.key}">${esc(t.name)}</option>`).join('');refreshPlayers();};
        roundEl.addEventListener('change',refreshTeams);teamEl.addEventListener('change',refreshPlayers);playerEl.addEventListener('change',load);load();
        document.getElementById('save-selection-override')?.addEventListener('click',officialHandler(()=>({label:`${playerEl.value}: selection corrected`,audit:'SELECTION_CORRECTED',detail:{round:Number(roundEl.value),team:teamEl.value,player:playerEl.value,value:String(selectionEl.value||'')}}),()=>{const all=getSelectionOverrides(),id=overrideId(Number(roundEl.value),teamEl.value,playerEl.value),v=String(selectionEl.value||'');if(v)all[id]=v;else delete all[id];saveSelectionOverrides(all);toast(v==='OUT'?`${playerEl.value} confirmed as not playing (score 0).`:v==='SELECTED'?`${playerEl.value} counted as selected.`:'Selection returned to the live feed.');}));
        document.getElementById('clear-selection-override')?.addEventListener('click',officialHandler(()=>({label:`${playerEl.value}: selection correction removed`,audit:'SELECTION_CORRECTED',detail:{round:Number(roundEl.value),team:teamEl.value,player:playerEl.value,value:''}}),()=>{const all=getSelectionOverrides();delete all[overrideId(Number(roundEl.value),teamEl.value,playerEl.value)];saveSelectionOverrides(all);selectionEl.value='';toast('Selection returned to live feed.');}));
      }
      document.getElementById('open-matchups-from-admin')?.addEventListener('click',()=>{matchupScoreEditOpen=true;commissionerDialog.close();routeTo('matchups/'+effectiveCurrentRound());});
    }
    if(commissionerTab==='finals'){
      const saveFinals=(useLadder=false)=>officialHandler({label:useLadder?'Finals seeds reset to the ladder':'Finals seeds changed',audit:'FINALS_SEEDED'},()=>saveFinalsNow(useLadder))();
      const saveFinalsNow=(useLadder=false)=>{
        const setup=getSeasonSetup(),seeds=useLadder?finalLadderSeeds():[0,1,2,3].map(i=>document.getElementById(`final-seed-${i}`)?.value).filter(Boolean);
        if(seeds.length!==4||new Set(seeds).size!==4){toast('Finals require four different teams.');return;}
        const finals={...seasonFinalsForRegularRounds(setup.pegsRegularRounds),bracket:{seededAt:new Date().toISOString(),seedSource:useLadder?'FINAL_REGULAR_LADDER':'COMMISSIONER_OVERRIDE',seeds}};
        saveSeasonSetup({...setup,finals,updatedAt:new Date().toISOString()});toast(`${useLadder?'Final ladder Top 4 restored':'Emergency finals seed override saved'}: ${seeds.map((k,i)=>`${i+1}. ${team(k).name}`).join(' · ')}`);render();renderCommissionerControls();
      };
      document.getElementById('save-finals-setup')?.addEventListener('click',()=>saveFinals(false));
      document.getElementById('reset-finals-ladder')?.addEventListener('click',()=>saveFinals(true));
    }
    if(commissionerTab==='windows'){
      document.getElementById('go-cycle-approvals')?.addEventListener('click',()=>{commissionerTab='approvals';renderCommissionerControls();});
      document.getElementById('go-cycle-draft')?.addEventListener('click',e=>{commissionerTab='draft';renderCommissionerControls();const el=document.getElementById('admin-draft-type');if(el){el.value=e.currentTarget.dataset.draftType||'Pre-Season';el.dispatchEvent(new Event('change',{bubbles:true}));}});
      document.getElementById('refresh-player-master')?.addEventListener('click',async e=>{
        const btn=e.currentTarget,cycle=rosterCycleState(),phase=playerMasterPhaseForCycle(cycle),original=btn.textContent;btn.disabled=true;
        try{
          const master=await refreshCurrentPlayerMaster(phase,(i,club)=>{btn.textContent=club==='DONE'?'Finalising…':`Capturing ${Math.min(Number(i)+1,18)}/18${club&&club!=='MASTER'?` · ${club}`:''}`;});
          toast(master.complete?`${phase} SuperCoach list captured: ${master.player_count} players · ${master.listed_count} listed · ${master.unlisted_count} unlisted. Confirm it to open the roster window.`:`SuperCoach list capture is incomplete. ${master.club_count}/18 clubs returned.`);
        }catch(err){console.warn(err);toast(err.message||'Could not capture the SuperCoach player list.');}
        finally{btn.disabled=false;btn.textContent=original;renderCommissionerControls();}
      });
      document.getElementById('attest-player-master-season')?.addEventListener('change',e=>{
        if(!e.currentTarget.checked)return;const master=getPlayerMaster();if(!master)return;
        if(!confirm(`Confirm that this list uses the official ${rosterCycleState().season} SuperCoach prices? Renewals, elevations and the draft pool will all use these prices.`)){e.currentTarget.checked=false;return;}
        savePlayerMaster({...master,season_check:{...(master.season_check||{}),attestedAt:new Date().toISOString(),attestedBy:'Commissioner'}});
        if(backendConfigured())void logCommissioner('PLAYER_MASTER_SEASON_ATTESTED','player_master',`${master.season}-${master.phase}`,{season:master.season,phase:master.phase,capturedAt:master.captured_at}).catch(()=>{});
        toast('Season confirmed for this list.');renderCommissionerControls();
      });
      document.getElementById('discard-player-master')?.addEventListener('click',()=>{
        const master=getPlayerMaster();if(!master||master.confirmed_at)return;
        if(!confirm(`Discard the ${master.season} ${master.phase} SuperCoach list captured ${fmtDate(master.captured_at)}? Your name-check decisions are kept for the next capture.`))return;
        savePlayerMaster({season:null,phase:null,captured_at:null,confirmed_at:null,complete:false,status:'DISCARDED',players:[],club_results:[],identity:normalizedPlayerIdentity(master.identity),discarded_at:new Date().toISOString()});
        toast('Capture discarded. Capture again once SuperCoach publishes the new prices.');renderCommissionerControls();
      });
      document.getElementById('save-identity-decisions')?.addEventListener('click',()=>{
        const master=getPlayerMaster(),byKey=new Map((master?.players||[]).map(p=>[scPlayerKey(p),p]));
        const decisions=[...document.querySelectorAll('[data-identity-roster]')].filter(el=>el.value).map(el=>el.value==='__not_on_list__'?{action:'not-on-list',rosterPlayer:el.dataset.identityRoster}:{action:'link',rosterPlayer:el.dataset.identityRoster,scKey:el.value,scName:byKey.get(el.value)?.scName||byKey.get(el.value)?.player||''});
        if(!decisions.length){toast('Choose a match or "Not on an AFL list" for at least one player.');return;}
        try{const m=savePlayerIdentityDecisions(decisions);toast(`${decisions.length} name decision${decisions.length===1?'':'s'} saved. ${m.missing_roster_count?`${m.missing_roster_count} still to decide.`:'Every roster player is accounted for.'}`);renderCommissionerControls();}
        catch(err){toast(err.message||'Could not save the name decisions.');}
      });
      document.querySelectorAll('[data-identity-reject]').forEach(btn=>btn.addEventListener('click',()=>{
        try{savePlayerIdentityDecisions([{action:'reject',rosterPlayer:btn.dataset.identityReject,scKey:btn.dataset.scKey}]);toast(`${btn.dataset.identityReject} unlinked. Choose the right SuperCoach player below.`);renderCommissionerControls();}
        catch(err){toast(err.message||'Could not unlink that player.');}
      }));
      document.querySelectorAll('[data-identity-undo-not-on-list]').forEach(btn=>btn.addEventListener('click',()=>{
        const master=getPlayerMaster();if(!master)return;const identity=normalizedPlayerIdentity(master.identity);delete identity.notOnList[canonicalPlayerName(btn.dataset.identityUndoNotOnList)];
        savePlayerMaster(reconcilePlayerMaster({...master,identity},effectiveRosters()));renderCommissionerControls();
      }));
      document.getElementById('confirm-player-master')?.addEventListener('click',async()=>{
        const cycle=rosterCycleState(),phase=playerMasterPhaseForCycle(cycle);
        try{
          const out=await officialChange({label:`${phase} SuperCoach list confirmed – roster window open`,audit:'WINDOW_OPENED',detail:{season:cycle.season,phase}},()=>confirmPlayerMasterAndOpenWindow(phase));
          const master=out.result,renewed=phase==='Pre-Season'?lastAutoRenewals.length:0;toast(`${phase} SuperCoach list confirmed. ${master.listed_count} listed · ${master.unlisted_count} unlisted. The ${phase} Roster Window is now open.${renewed?` ${renewed} expired contract${renewed===1?'':'s'} renewed automatically.`:''}`);offerUndo(out.undo,'Roster window opened');
          if(backendConfigured())void seedRegister().catch(e=>console.warn('Register update deferred',e));
        }catch(err){toast(err.message||'Could not confirm the SuperCoach player list.');}
        render();renderCommissionerControls();
      });
      document.getElementById('save-season-averages')?.addEventListener('click',async e=>{
        const btn=e.currentTarget,season=Number(btn.dataset.season),label=btn.textContent;btn.disabled=true;
        try{const saved=await captureSeasonAverages(season,(i,code)=>{btn.textContent=i>=18?'Saving…':`Reading ${code} (${i+1}/18)…`;});toast(`${season} averages saved for ${saved.playerCount} players.`);}
        catch(err){toast(err.message||'Could not save the averages.');btn.textContent=label;btn.disabled=false;return;}
        render();renderCommissionerControls();
      });
      document.getElementById('check-late-additions')?.addEventListener('click',async e=>{
        const btn=e.currentTarget,cycle=rosterCycleState(),season=Number(cycle.season),label=btn.textContent;let fresh=null;btn.disabled=true;
        try{fresh=await fetchSuperCoachPlayers(season,(i,code)=>{btn.textContent=`Reading ${code} (${i+1}/18)…`;});}
        catch(err){toast(err.message||'Could not read SuperCoach.');btn.textContent=label;btn.disabled=false;return;}
        btn.textContent=label;btn.disabled=false;
        const master=getPlayerMaster(),adds=lateAdditionsFrom(master,fresh.players);
        await reviewFlow({
          title:'Late AFL list additions',
          intro:'Only players who are new to SuperCoach since the list was confirmed are added. Nothing else changes.',
          checks:async()=>[{ok:fresh.clubs===18,label:'All 18 clubs read',detail:`${fresh.clubs}/18`},{ok:Boolean(master),label:'A confirmed SuperCoach list exists',detail:''},{ok:adds.length>0,label:'New players found',detail:adds.length?`${adds.length}`:'No new players since the list was confirmed.'}],
          preview:async()=>`<ul class="diff-list">${adds.map(p=>`<li class="add">${esc(p.player)} · ${esc(p.club)} · ${esc(p.position)} · ${money(p.price)}</li>`).join('')}</ul><p>They join the SuperCoach list${draftPoolRecord()?' and the current draft pool':''}.</p>`,
          confirmLabel:`Add ${adds.length} player${adds.length===1?'':'s'}`,
          run:async()=>{
            const now=new Date().toISOString(),m=getPlayerMaster();
            const merged={...m,players:[...(m.players||[]),...adds].sort((a,b)=>String(a.player).localeCompare(String(b.player))),player_count:(m.players||[]).length+adds.length,late_additions:[...(Array.isArray(m.late_additions)?m.late_additions:[]),{at:now,added:adds.length,players:adds.map(p=>p.player)}]};
            savePlayerMaster(merged);
            // The draft pool for this window's draft(s) gets the same players.
            const phase=String(cycle.phase).startsWith('MIDSEASON')?'Mid-Season':'Pre-Season',poolRows=adds.map(p=>({player:p.player,club:p.club,position:p.position,price:p.price,startPrice:p.startPrice,average:p.average,source:'Supercoach.live (late addition)'}));
            if(backendConfigured()){
              const pools=await commissionerFetch(`/rest/v1/pegs_draft_pools?select=session_id,players&season=eq.${season}&phase=eq.${encodeURIComponent(phase)}`)||[];
              for(const pool of pools){const have=new Set((pool.players||[]).map(p=>canonicalPlayerName(p.player))),extra=poolRows.filter(p=>!have.has(canonicalPlayerName(p.player)));if(!extra.length)continue;const players=[...(pool.players||[]),...extra].sort((a,b)=>String(a.player).localeCompare(String(b.player)));await commissionerFetch(`/rest/v1/pegs_draft_pools?session_id=eq.${encodeURIComponent(pool.session_id)}`,{method:'PATCH',body:JSON.stringify({players,player_count:players.length})});}
              draftPoolCache=null;await loadDraftPool().catch(()=>{});
              await logCommissioner('LATE_LIST_ADDITIONS','player_master',String(season),{season,phase,added:adds.map(p=>p.player)});
            }else{const pool=draftPoolRecord();if(pool&&Number(pool.season)===season&&normalizedDraftType(pool.phase)===phase){draftPoolCache={...pool,players:[...(pool.players||[]),...poolRows]};localStorage.setItem(DRAFT_POOL_KEY,JSON.stringify(draftPoolCache));}}
            return {message:`${adds.length} player${adds.length===1?'':'s'} added.`};
          }
        });
        render();renderCommissionerControls();
      });
      document.getElementById('delist-retired-players')?.addEventListener('click',async()=>{
        const cycle=rosterCycleState(),phase=rosterCyclePhaseWindow(cycle.phase);if(!phase)return;
        await reviewFlow({
          title:'Delist players no longer on an AFL list',
          intro:'These players are not on the confirmed SuperCoach list, so they have retired or been delisted by their AFL club. Rule 4.3: they are delisted from PEGS.',
          checks:async()=>{const g=retiredRosterPlayers();return [{ok:g.length>0,label:'Players to delist',detail:g.length?'':'Nothing to delist any more.'}];},
          preview:async()=>`<ul class="diff-list">${retiredRosterPlayers().map(g=>`<li class="remove">${esc(g.owner)}: ${esc(g.players.join(', '))}</li>`).join('')}</ul><p>If a player is listed by mistake, undo “Not on an AFL list” in the name check instead.</p>`,
          confirmLabel:'Delist these players',
          run:async()=>{
            const out=await officialChange({label:'Players no longer on an AFL list delisted',audit:'RETIRED_DELISTED',detail:{phase,season:cycle.season}},()=>{
              const groups=retiredRosterPlayers(),now=new Date().toISOString();
              for(const g of groups)addCommissionerAction({type:'Delisted',status:'CONFIRMED',team:g.teamKey,players:g.players,phase,season:Number(cycle.season),reason:'NOT_ON_AFL_LIST',timestamp:now,detail:`Not on an AFL list (retired or delisted by their club): ${g.players.join(', ')}`});
              return groups.reduce((n,g)=>n+g.players.length,0);
            });
            return {message:`${out.result} player${out.result===1?'':'s'} delisted.`,undo:out.undo};
          }
        });
        render();renderCommissionerControls();
      });
      document.getElementById('close-roster-window')?.addEventListener('click',async()=>{
        const cycle=rosterCycleState(),phase=rosterCyclePhaseWindow(cycle.phase);if(!phase)return;
        const pending=rosterCyclePending(phase);
        if(pending.length){toast(`${pending.length} unresolved ${phase} request${pending.length===1?' remains':'s remain'}. Resolve every request before closing the roster window.`);commissionerTab='approvals';renderCommissionerControls();return;}
        await reviewFlow({
          title:`Close the ${phase} roster window`,
          intro:'Closing the window locks lists for the draft and freezes the draft player pool.',
          checks:async()=>{
            await syncFromServer().catch(()=>{});
            const readiness=rosterWindowOfficialReadiness(),illegal=readiness.illegal||[],expired=readiness.expired||[],still=rosterCyclePending(phase);
            return [
              {ok:!still.length,label:'Every request is decided',detail:still.length?`${still.length} still waiting – see Requests.`:''},
              (()=>{const gone=retiredRosterPlayers();return {ok:!gone.length,label:'Players no longer on an AFL list are delisted',detail:gone.length?gone.map(g=>`${g.owner}: ${g.players.join(', ')}`).join(' · ')+' – use “Review and delist”.':''};})(),
              {ok:!expired.length,label:'Every expired Main contract is renewed or delisted',detail:expired.length?expired.slice(0,6).map(x=>`${x.owner}: ${x.player}`).join(', ')+(expired.length>6?'…':''):''},
              {ok:!illegal.length,label:'Every team is within the rules',detail:illegal.length?`${illegal.map(t=>t.owner).join(', ')} must get back under the caps first.`:''}
            ];
          },
          preview:async()=>{const groups=phase==='Pre-Season'?remainingPreseasonRookies():[];return `${groups.length?`<p><strong>Rookies not elevated are delisted automatically:</strong></p><ul class="diff-list">${groups.map(g=>`<li class="remove">${esc(team(g.teamKey).owner)}: ${esc(g.players.join(', '))}</li>`).join('')}</ul>`:''}<p>The ${esc(phase)} draft pool is frozen from the confirmed SuperCoach list, then the ${esc(phase)} Draft is next.</p>`;},
          confirmLabel:'Close the window',
          run:async()=>{
            const out=await officialChange({label:`${phase} Roster Window closed`,audit:'WINDOW_CLOSED',detail:{phase,season:cycle.season},backupLabel:`Before closing the ${phase} roster window`},async()=>{
              const rookieExpiry=phase==='Pre-Season'?await autoDelistRemainingPreseasonRookies(cycle.season):{playerCount:0};
              const pool=await buildDraftPoolFromPlayerMaster(phase);
              setRosterCyclePhase(phase==='Pre-Season'?'PRESEASON_DRAFT':'MIDSEASON_DRAFT',{season:cycle.season,reason:'roster_window_closed'});
              return {rookieExpiry,pool};
            });
            commissionerTab='draft';
            const r=out.result;return {message:`${phase} Roster Window closed.${r.rookieExpiry.playerCount?` ${r.rookieExpiry.playerCount} Rookie${r.rookieExpiry.playerCount===1?' was':'s were'} delisted.`:''} ${r.pool.player_count} players are in the draft pool.`,undo:out.undo};
          }
        });
        render();renderCommissionerControls();
      });
    }
    if(commissionerTab==='season'){
      document.getElementById('go-roster-cycle')?.addEventListener('click',()=>{commissionerTab='windows';renderCommissionerControls();});
      let analysed=(()=>{const x=getSeasonSetup();return !x.active&&String(x.status||'').toUpperCase()==='COMPLETE'?newSeasonTemplate(x):x;})();
      const currentPegsFixtures=()=>parsePegsFixtureCsv(document.getElementById('pegs-fixture-csv')?.value||'');
      const refreshMidOptions=()=>{
        const regular=Math.max(4,Number(document.getElementById('season-regular-rounds')?.value||20)),el=document.getElementById('season-mid-draft-round');if(!el)return;
        const selected=midSeasonDraftRound(el.value||analysed.midSeasonDraftAfterRound,regular);
        el.innerHTML=Array.from({length:Math.max(1,regular-1)},(_,i)=>i+1).map(r=>`<option value="${r}" ${r===selected?'selected':''}>After Round ${r}</option>`).join('');
      };
      const renderSeasonAnalysis=()=>{
        const pegs=currentPegsFixtures(),structure=document.getElementById('season-structure-preview'),fixtureStatus=document.getElementById('season-fixture-status'),roundPreview=document.getElementById('season-round-preview'),opening=document.getElementById('opening-round-map'),activation=document.getElementById('season-activation-status'),activateBtn=document.getElementById('save-season-setup');
        if(structure)structure.innerHTML=seasonStructurePreview(analysed);
        if(fixtureStatus)fixtureStatus.innerHTML=fixtureConfirmationHtml(analysed);
        if(roundPreview)roundPreview.innerHTML=seasonRoundPreview(analysed);
        if(opening)opening.innerHTML=openingRoundMappingControls(analysed);
        if(activation)activation.innerHTML=seasonActivationChecklistHtml(analysed,pegs);
        const r=seasonActivationReadiness(analysed,pegs),ready=r.structure&&r.roster&&r.afl&&r.pegs&&r.finals;
        if(activateBtn)activateBtn.disabled=!ready;
      };
      const analyse=()=>{
        const year=Number(document.getElementById('season-year')?.value||analysed.season||currentSeason()+1),regular=Math.max(4,Number(document.getElementById('season-regular-rounds')?.value||20)),mid=midSeasonDraftRound(document.getElementById('season-mid-draft-round')?.value||analysed.midSeasonDraftAfterRound,regular),csv=document.getElementById('afl-fixture-csv')?.value||'',parsed=applySeasonFixtureRules(parseAflFixtureCsv(csv),year),existing=analysed?.openingRound?.bankDestinations||{},mapped=openingRoundBankingAllowed(year)?applyOpeningBankDestinations(parsed,Object.keys(existing).length?existing:parsed.openingRound?.suggestedBankDestinations||{}):parsed,verified=Boolean(analysed.fixtureVerified)&&Number(analysed.fixtureProviderYear||0)===year;
        analysed={...analysed,season:year,currentRound:analysed.active?Number(analysed.currentRound||1):1,completedThroughRound:analysed.active?Number(analysed.completedThroughRound||0):0,openingRound:mapped.openingRound,aflFixtureCsv:csv,aflGameCount:mapped.games.length,rounds:mapped.rounds,pegsRegularRounds:regular,midSeasonDraftAfterRound:mid,finals:seasonFinalsForRegularRounds(regular,analysed.finals?.bracket||null),fixtureVerified:verified,liveScoringEnabled:(document.getElementById('season-live-enabled')?.value||'1')==='1'};
        renderSeasonAnalysis();return analysed;
      };
      document.getElementById('season-regular-rounds')?.addEventListener('change',()=>{refreshMidOptions();analyse();});
      document.getElementById('season-mid-draft-round')?.addEventListener('change',()=>analyse());
      document.getElementById('season-year')?.addEventListener('change',()=>analyse());
      document.getElementById('season-live-enabled')?.addEventListener('change',()=>analyse());
      document.getElementById('retrieve-afl-fixture')?.addEventListener('click',async()=>{
        const btn=document.getElementById('retrieve-afl-fixture'),year=Number(document.getElementById('season-year')?.value||analysed.season||currentSeason()+1);btn.disabled=true;btn.textContent='Retrieving…';
        try{
          const payload=await retrieveAflFixtureForSeason(year);document.getElementById('afl-fixture-csv').value=payload.csv;
          analysed={...analysed,fixtureSource:payload.source||'Squiggle AFL fixture API',fixtureRetrievedAt:payload.retrievedAt||new Date().toISOString(),fixtureVerifiedAt:new Date().toISOString(),fixtureProviderYear:Number(payload.season||year),fixtureVerified:true};
          analyse();
          const coverage=seasonFixtureCoverage(analysed);toast(coverage.ok?`${year} AFL fixture confirmed. Season activation gate is now satisfied.`:`${year} AFL fixture retrieved, but PEGS requires coverage through Round ${coverage.required}.`);
        }catch(e){console.warn(e);toast(e.message||'AFL fixture retrieval failed. Season activation remains locked.');}
        finally{btn.disabled=false;btn.textContent=`Retrieve ${year} AFL fixture`;}
      });
      document.getElementById('afl-fixture-file')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{document.getElementById('afl-fixture-csv').value=await f.text();analysed={...analysed,fixtureManualCorrection:true};analyse();toast(seasonFixtureVerified(analysed)?'Fixture CSV loaded for review. Successful retrieval remains confirmed.':'Fixture CSV loaded for review, but successful AFL fixture retrieval is still required before activation.');}catch(_){toast('The AFL fixture file could not be read.');}});
      document.getElementById('afl-fixture-csv')?.addEventListener('change',()=>{analysed={...analysed,fixtureManualCorrection:true};analyse();});
      document.getElementById('opening-round-map')?.addEventListener('change',()=>{analysed=readOpeningRoundMapping(analysed);renderSeasonAnalysis();});
      document.getElementById('generate-pegs-fixture')?.addEventListener('click',()=>{const regular=Math.max(4,Number(document.getElementById('season-regular-rounds')?.value||20)),fixtures=generatePegsFixture(regular);document.getElementById('pegs-fixture-csv').value=pegsFixtureCsv(fixtures);analysed={...analysed,pegsFixtures:fixtures};document.getElementById('pegs-fixture-preview').innerHTML=seasonFixturePreview(fixtures);renderSeasonAnalysis();toast(`${regular}-round PEGS H2H fixture generated.`);});
      document.getElementById('pegs-fixture-csv')?.addEventListener('input',e=>{const fixtures=parsePegsFixtureCsv(e.target.value);analysed={...analysed,pegsFixtures:fixtures};document.getElementById('pegs-fixture-preview').innerHTML=seasonFixturePreview(fixtures);renderSeasonAnalysis();});
      document.getElementById('save-season-progress')?.addEventListener('click',officialHandler({label:'Season setup saved',audit:'SEASON_SAVED'},()=>{let base=analyse();base=readOpeningRoundMapping(base);const fixtures=currentPegsFixtures(),regular=Number(base.pegsRegularRounds||20),prior=getSeasonSetup(),priorOrder=(storedPreSeasonOrder(prior)||finalsAdjustedDraftOrder()),value={...base,active:false,status:'SETUP',currentRound:1,completedThroughRound:0,pegsFixtures:fixtures,finals:seasonFinalsForRegularRounds(regular,base.finals?.bracket||null),preSeasonDraftOrder:priorOrder,preSeasonDraftOrderBasis:'FINALS',updatedAt:new Date().toISOString()};saveSeasonSetup(value);toast(`${value.season} Season Setup progress saved. You can leave this tab and come back without losing anything.`);}));
      document.getElementById('save-season-setup')?.addEventListener('click',async()=>{
        let base=analyse();base=readOpeningRoundMapping(base);const fixtures=currentPegsFixtures(),regular=Number(base.pegsRegularRounds||20),wasActive=Boolean(base.active);
        await reviewFlow({
          title:wasActive?`Save ${base.season} season settings`:`Activate the ${base.season} season`,
          checks:async()=>{const r=seasonActivationReadiness(base,fixtures);return [{ok:r.roster,label:'Pre-season lists are complete',detail:r.roster?'':'The Preseason Roster Window, Pre-Season Draft and Rookie Draft must all be completed.'},{ok:r.afl,label:'The AFL fixture is confirmed',detail:r.afl?'':'Retrieve and confirm the AFL fixture through the Grand Final round.'},{ok:!r.fixtureErrors.length,label:'The head-to-head draw is valid',detail:r.fixtureErrors[0]||''}];},
          preview:async()=>`<p><strong>${base.season}</strong>: ${regular} head-to-head rounds, then finals in Rounds ${regular+1}–${regular+3}. Mid-season break after Round ${base.midSeasonDraftAfterRound}.</p>${wasActive?'':'<p>Round 1 opens for scoring straight away.</p>'}`,
          confirmLabel:wasActive?'Save settings':'Activate the season',
          run:async()=>{
            const out=await officialChange({label:wasActive?`${base.season} season settings saved`:`${base.season} season activated`,audit:'SEASON_ACTIVATED',detail:{season:base.season}},()=>{const prior=getSeasonSetup(),priorOrder=(storedPreSeasonOrder(prior)||finalsAdjustedDraftOrder()),value={...base,active:true,status:'ACTIVE',currentRound:wasActive?Number(base.currentRound||1):1,completedThroughRound:wasActive?Number(base.completedThroughRound||0):0,pegsFixtures:fixtures,finals:seasonFinalsForRegularRounds(regular,wasActive?base.finals?.bracket:null),preSeasonDraftOrder:priorOrder,preSeasonDraftOrderBasis:'FINALS',updatedAt:new Date().toISOString()};saveSeasonSetup(value);setRosterCyclePhase('ROSTERS_LOCKED',{season:value.season,reason:'season_activated'});return value;});
            const pill=document.getElementById('season-pill-year');if(pill)pill.textContent=String(out.result.season);
            return {message:`${out.result.season} season ${wasActive?'settings saved':'activated'}.`,undo:out.undo};
          }
        });
        render();renderCommissionerControls();
      });
      document.getElementById('deactivate-season-setup')?.addEventListener('click',async()=>{await reviewFlow({title:'Deactivate the season',intro:'Use this only to correct the season setup. Scoring pauses until the season is activated again.',checks:async()=>[{ok:Boolean(activeSeasonSetup()),label:'A season is active'}],preview:async()=>'<p>The season goes back to setup. Finalised rounds are kept.</p>',confirmLabel:'Deactivate',run:async()=>{const out=await officialChange({label:'Season deactivated',audit:'SEASON_DEACTIVATED'},()=>{saveSeasonSetup({...getSeasonSetup(),active:false,status:'SETUP',updatedAt:new Date().toISOString()});});const pill=document.getElementById('season-pill-year');if(pill)pill.textContent=String(currentSeason());return {message:'Season deactivated.',undo:out.undo};}});render();renderCommissionerControls();});
      refreshMidOptions();renderSeasonAnalysis();
    }
    if(commissionerTab==='draft'){
      startDraftTicker();
      const adminTick=()=>{const el=document.getElementById('admin-draft-countdown');if(el)el.textContent=clockText(draftSecondsRemaining(getDraftState()));};adminTick();
      document.getElementById('admin-draft-type')?.addEventListener('change',e=>{const box=document.getElementById('admin-draft-order-preview'),poolBox=document.getElementById('admin-draft-pool-status'),midBox=document.getElementById('midseason-draft-readiness'),lifeBox=document.getElementById('draft-lifecycle-readiness'),life=draftLifecycleReadiness(e.target.value);if(box)box.innerHTML=draftOrderPreviewHtml(e.target.value);if(poolBox)poolBox.innerHTML=draftPoolStatusHtml(e.target.value);if(lifeBox){lifeBox.className=`notice ${life.ready?'success':'amber'}`;lifeBox.innerHTML=`<strong>Roster Cycle:</strong> ${esc(life.reason)}`;}if(midBox){midBox.style.display=normalizedDraftType(e.target.value)==='Mid-Season'?'block':'none';midBox.innerHTML=`<strong>Scheduled Mid-Season Draft:</strong> ${esc(midSeasonDraftReadiness().reason)}`;}});
      document.getElementById('start-draft')?.addEventListener('click',async()=>{
        const type=normalizedDraftType(document.getElementById('admin-draft-type').value);
        await reviewFlow({
          title:`Start the ${type} draft`,
          checks:async()=>{const pool=draftPoolRecord(),season=draftSeasonFor(type),life=draftLifecycleReadiness(type),mid=type==='Mid-Season'?midSeasonDraftReadiness():{ready:true,reason:''},poolOk=Boolean(pool?.complete&&Number(pool.season)===season&&normalizedDraftType(pool.phase)===draftPoolPhase(type));return [{ok:!getDraftState().active,label:'No other draft is running'},{ok:life.ready,label:'The roster cycle is ready for this draft',detail:life.ready?'':life.reason},{ok:mid.ready,label:'Mid-season timing',detail:mid.ready?'':mid.reason,blocking:type==='Mid-Season'},{ok:poolOk,label:'The frozen player pool is ready',detail:poolOk?`${pool.player_count||pool.players?.length||0} players`:(type==='Rookie Draft'?'The completed Pre-Season draft pool is required first.':'Close the roster window first so PEGS can build the draft pool.')}];},
          preview:async()=>draftOrderPreviewHtml(type),
          confirmLabel:'Start the draft',
          run:async()=>{
            await syncServerAuthority();
            await rebaseDraftPicks([type]);
            setTimeout(()=>void maybeSkipUnableDraftPicks(true),1500);
            const out=await officialChange({label:`${type} draft started`,audit:'DRAFT_STARTED',detail:{type}},()=>{const pool=draftPoolRecord(),season=draftSeasonFor(type),ladderSnapshot=draftLadderOrder(type),picks=draftPickLedger(type,{ladderOrder:ladderSnapshot}),order=picks.map(p=>p.owner),now=new Date().toISOString(),value={active:true,type,season,rounds:draftRoundsFor(type),timerSeconds:180,currentIndex:0,currentPick:1,ladderSnapshot,baseOrder:picks.map(p=>p.originalOwner),picks,order,poolSessionId:pool.session_id,sessionId:'draft-'+Date.now(),startedAt:now,pickStartedAt:now,updatedAt:now,reorders:[]};saveDraftState(value);void logCommissioner('DRAFT_STARTED','draft',value.sessionId,{type,season,poolSessionId:pool.session_id,playerCount:pool.player_count});return value;});
            return {message:`The ${out.result.season} ${out.result.type} draft is live. Pick 1 has 3 minutes.`,undo:out.undo};
          }
        });
        render();renderCommissionerControls();
      });
      document.getElementById('push-draft-back')?.addEventListener('click',async()=>{
        const before=getDraftState(),pick=Number(before.currentPick||1),lateTeam=currentDraftTeam(before),promotedTeam=nextDraftTeam(before);
        if(!before.active||!draftIsOvertime(before)||!promotedTeam){toast('That pick cannot currently be pushed back.');return;}
        try{
          if(backendConfigured()){
            const value=await commissionerRpc('pegs_push_draft_pick_back',{});
            if(value&&typeof value==='object'){const {_version,...clean}=value;localStorage.setItem(DRAFT_STATE_KEY,JSON.stringify(clean));if(_version)setStateVersions({draft_state:_version});}
            await syncFromServer().catch(()=>{});void flushNotifications(true);
          } else {
            const result=pushDraftPickBackLocal(); if(!result.changed){toast(result.reason||'That pick cannot be pushed back.');return;}
          }
          toast(`${team(promotedTeam).name} promoted to Pick ${pick}; ${team(lateTeam).name} moves to Pick ${pick+1}.`);render();renderCommissionerControls();
        }catch(e){toast(e.message||'Could not reorder the overdue pick.');}
      });
      document.getElementById('end-draft')?.addEventListener('click',async()=>{
        const cur=getDraftState();
        await reviewFlow({title:`End the ${cur.type||''} draft`,checks:async()=>[{ok:Boolean(getDraftState().active),label:'The draft is running'}],preview:async()=>`<p>Pick ${Number(cur.currentPick||1)} and later picks are not used. ${normalizedDraftType(cur.type)==='Pre-Season'?'The Rookie Draft is next.':normalizedDraftType(cur.type)==='Rookie Draft'?'Lists are locked for the season.':'Lists are locked and scoring resumes.'}</p>`,confirmLabel:'End the draft',
          run:async()=>{const out=await officialChange({label:'Draft ended',audit:'DRAFT_ENDED',detail:{type:cur.type,season:cur.season}},()=>{
        const current=getDraftState(),value={...current,active:false,endedAt:new Date().toISOString(),updatedAt:new Date().toISOString()};saveDraftState(value);
        if(normalizedDraftType(current.type)==='Pre-Season'){setRosterCyclePhase('ROOKIE_DRAFT',{season:current.season||draftSeasonFor('Pre-Season'),reason:'preseason_draft_complete'});commissionerTab='draft';toast('Pre-Season Draft ended. The Rookie Draft is now the next step in the same order.');}
        else if(normalizedDraftType(current.type)==='Rookie Draft'){captureScoringSnapshot('Pre-Season',1,current.season||draftSeasonFor('Rookie Draft'));setRosterCyclePhase('ROSTERS_LOCKED',{season:current.season||draftSeasonFor('Rookie Draft'),reason:'rookie_draft_complete'});commissionerTab='season';toast('Rookie Draft ended. Preseason rosters are now locked and Season Setup can be activated once its other checks are green.');}
        else if(normalizedDraftType(current.type)==='Mid-Season'){const from=nextUnfinalizedScoringRound();captureScoringSnapshot('Mid-Season',from,current.season||currentSeason());setRosterCyclePhase('POST_MIDSEASON_LOCKED',{season:current.season||currentSeason(),reason:'midseason_draft_complete'});commissionerTab='scores';toast(`Mid-Season Draft ended. Rosters are locked from Round ${from} through the end of the season. Round Control is ready.`);}
        else toast('Draft ended.');
          });return {message:'Draft ended.',undo:out.undo};}});
        render();renderCommissionerControls();
      });
    }
    if(commissionerTab==='accounts'){
      document.getElementById('reload-team-accounts')?.addEventListener('click',async()=>{await loadTeamAccounts();renderCommissionerControls();});
      document.getElementById('provision-team-accounts')?.addEventListener('click',async()=>{try{const x=await teamAccountAdmin('provision_missing');teamCredentialCache=x.credentials||[];await loadTeamAccounts();toast(`${teamCredentialCache.length} team account${teamCredentialCache.length===1?'':'s'} created.`);renderCommissionerControls();}catch(e){toast(e.message||'Could not provision team accounts.');}});
      document.querySelectorAll('[data-reset-team-password]').forEach(btn=>btn.addEventListener('click',async()=>{const k=btn.dataset.resetTeamPassword;if(!confirm(`Create a new 12-character password for ${team(k).owner}? Their old password stops working straight away.`))return;try{const x=await teamAccountAdmin('reset',k);teamCredentialCache=x.credential?[x.credential]:[];await loadTeamAccounts();toast(`${team(k).owner} password reset.`);renderCommissionerControls();}catch(e){toast(e.message||'Password reset failed.');}}));
    }
    if(commissionerTab==='backups'){
      document.getElementById('create-manual-backup')?.addEventListener('click',async()=>{const suggested=`Restore point · ${roundLabel(archivedSeasonRound())}`;const entered=prompt('Name this restore point (optional):',suggested);if(entered===null)return;const btn=document.getElementById('create-manual-backup');if(btn){btn.disabled=true;btn.textContent='Saving…';}try{const id=await createServerBackup('MANUAL',String(entered||'').trim()||suggested);await syncAudit();toast(`Restore point #${id} saved.`);renderCommissionerControls();}catch(e){toast(e.message||'The restore point could not be saved.');if(btn){btn.disabled=false;btn.textContent='Create manual archive';}}});
      document.getElementById('reload-backups')?.addEventListener('click',async()=>{await Promise.all([syncBackups(),syncAudit(),loadLeagueFiles()]);renderCommissionerControls();});
      bindLeagueFilesCard();
      document.querySelectorAll('[data-backup-excel]').forEach(btn=>btn.addEventListener('click',async()=>{const original=btn.textContent;btn.disabled=true;btn.textContent='Preparing…';try{await exportBackupExcel(btn.dataset.backupExcel);toast('Excel archive downloaded.');}catch(e){toast(e.message||'Excel archive failed.');}finally{btn.disabled=false;btn.textContent=original;}}));
      document.querySelectorAll('[data-backup-restore]').forEach(btn=>btn.addEventListener('click',async()=>{try{if(await restoreServerBackup(btn.dataset.backupRestore)){await syncAudit();toast('Archive restored.');render();renderCommissionerControls();}}catch(e){toast(e.message||'Restore failed.');}}));
    }
    if(commissionerTab==='figureheads'){
      document.querySelectorAll('[data-figurehead-select]').forEach(el=>el.addEventListener('change',()=>{const all=getFigureheadOverrides(),key=el.dataset.figureheadSelect;if(el.value)all[key]=el.value;else delete all[key];saveFigureheadOverrides(all);toast(el.value?`${team(key).name} figurehead pinned to ${el.value}.`:`${team(key).name} returned to automatic figurehead.`);render();renderCommissionerControls();}));
    }
  }

  function render() {
    clearInteractionDraft();
    const {page,parts}=currentRoute();
    setNavState(page);
    if(page==='home') renderHome();
    else if(page==='matchups') renderMatchups(parts);
    else if(page==='results') renderResults(parts);
    else if(page==='teams') renderTeams();
    else if(page==='team') renderTeamDetail((parts[0]||'BRETT').toUpperCase());
    else if(page==='ladder') renderLadder();
    else if(page==='draft') renderDraft();
    else if(page==='transactions') renderTransactions();
    else if(page==='history') renderHistory();
    else renderHome();
    lastRenderedStateFingerprint=uiStateFingerprint();
    lastRenderedHash=location.hash||'#home';
    main.focus({preventScroll:true});
  }

  function refreshDraftCheck() {
    const out=document.getElementById('draft-check-output'); if(!out) return;
    const p=draftSelection?draftPlayerByName(draftSelection):null;
    if(!p){out.innerHTML='<div class="notice" style="margin-top:16px">Select an available player to run the salary-cap and positional checks.</div>';return;}
    const state=getDraftState(),key=currentDraftTeam(state),canSubmit=Boolean(state.active&&teamLoggedIn()&&loggedTeamKey()===key);
    const terms=draftTerms(state);
    out.innerHTML=draftCheckOutput(key,p,terms.contract,terms.status,canSubmit,false,document.getElementById('draft-fixed-position')?.value||String(p.position||'').split('/')[0]);
  }

  // =====================================================================
  // PEGS v15 data layer
  //  * Every copy of the app reports its version; the server refuses saves
  //    from out-of-date copies and the app offers a one-tap update.
  //  * Shared settings are saved with version numbers: a save based on an
  //    out-of-date screen is refused instead of overwriting newer data.
  //  * Official actions (approvals, finalising, draft steps, closing the
  //    season ...) are sent as ONE all-or-nothing server step that checks,
  //    applies, logs and backs up. If anything fails, nothing changes.
  //  * League history is individual records replayed in the order things
  //    happened; the server rebuilds every roster itself.
  // =====================================================================
  const APP_VERSION = '15.0.15';
  const STATE_VERSIONS_KEY = 'pegs-state-versions-v15';
  const HISTORY_HEAD_KEY = 'pegs-history-head-v15';
  const RESULTS_VERSIONS_KEY = 'pegs-results-versions-v15';
  const REGISTER_KEY = 'pegs-register-v15';
  const NOTIFICATIONS_KEY = 'pegs-notifications-v15';
  const NOTIFICATIONS_SEEN_KEY = 'pegs-notifications-seen-v15';
  const MANIFEST_SEEN_KEY = 'pegs-manifest-seen-v15';
  const REMEMBER_KEY = 'pegs-keep-signed-in-v15';
  const SEASON_AVERAGES_KEY = 'pegs-season-averages-v15';
  const STATE_KEY_LS = {
    score_overrides: OVERRIDE_KEY, selection_overrides: SELECTION_OVERRIDE_KEY, draft_state: DRAFT_STATE_KEY,
    season_setup: SEASON_SETUP_KEY, live_feed: LIVE_FEED_KEY, opening_bank: OPENING_BANK_KEY,
    proposal_windows: PROPOSAL_WINDOWS_KEY, scoring_snapshots: SCORING_SNAPSHOTS_KEY, player_master: PLAYER_MASTER_KEY,
    figurehead_overrides: FIGUREHEAD_OVERRIDE_KEY, transaction_reversals: TRANSACTION_REVERSALS_KEY,
    season_averages: SEASON_AVERAGES_KEY
  };
  const LEAGUE_CACHE_KEYS = [...Object.values(STATE_KEY_LS), COMM_ACTIONS_KEY, SEASON_RESULTS_KEY, PROPOSALS_KEY, DRAFT_POOL_KEY,
    STATE_VERSIONS_KEY, HISTORY_HEAD_KEY, RESULTS_VERSIONS_KEY, REGISTER_KEY, NOTIFICATIONS_KEY, MANIFEST_SEEN_KEY];

  let captureCtx = null;
  let lastManifest = null;
  let syncInFlight = null;
  let releaseInfo = { min: APP_VERSION, latest: APP_VERSION, notes: '', v15Status: '' };
  let updateRequired = false;
  let lastUndo = null;
  let healthCache = null;
  let registerIndexCache = null;
  let notificationsFlushAt = 0;
  let v15StatusCache = null;

  function versionNumber(v){const p=String(v||'').replace(/[^0-9.]/g,'').split('.');return Number(p[0]||0)*1e6+Number(p[1]||0)*1e3+Number(p[2]||0);}
  function readJson(key,fallback){try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch(_){return fallback;}}
  function writeJson(key,value){localStorage.setItem(key,JSON.stringify(value));}
  function nameKey(value){return canonicalPlayerName(value).replace(/ /g,'');}
  function getStateVersions(){return readJson(STATE_VERSIONS_KEY,{})||{};}
  function setStateVersions(patch){if(!patch||typeof patch!=='object')return;writeJson(STATE_VERSIONS_KEY,{...getStateVersions(),...patch});}
  function getHistoryHead(){return Number(localStorage.getItem(HISTORY_HEAD_KEY)||0);}
  function v15Ready(){return String(releaseInfo.v15Status||lastManifest?.release?.v15Status||'').toUpperCase()==='COMPLETE';}

  // ---- Errors from the server, in plain language -------------------------
  function serverError(e){
    const text=String(e?.message||e||'');
    const m=/(UPDATE_REQUIRED|CONFLICT|BLOCKED|MFA_REQUIRED|BASELINE_MISSING):\s*([^\[]*)/.exec(text);
    if(m)return {kind:m[1],message:m[2].trim().replace(/\s+-\s*$/,'')};
    if(/Failed to fetch|NetworkError|Load failed|network/i.test(text))return {kind:'NETWORK',message:'No connection to the PEGS server. Check your internet connection and try again.'};
    if(/Commissioner access required|42501/.test(text))return {kind:'DENIED',message:'Commissioner access is required for that.'};
    return {kind:'OTHER',message:text.replace(/\s*\[[A-Z0-9]+\]\s*$/,'')||'Something went wrong.'};
  }
  function friendlyError(e){const x=serverError(e);if(x.kind==='UPDATE_REQUIRED')showUpdateBanner(true);return new Error(x.message);}

  async function callRpc(name,args={},mode='auto'){
    if(!backendConfigured())throw new Error('The PEGS server is not configured.');
    const path='/rest/v1/rpc/'+name,options={method:'POST',body:JSON.stringify(args||{})};
    try{return mode==='commissioner'?await commissionerFetch(path,options):await backendFetch(path,options,true,mode);}
    catch(e){const x=serverError(e);if(x.kind==='UPDATE_REQUIRED')showUpdateBanner(true);throw e;}
  }
  const commissionerRpc=(name,args)=>callRpc(name,args,'commissioner');

  // ---- Version check -------------------------------------------------------
  function handleRelease(rel){
    if(!rel)return;
    releaseInfo={...releaseInfo,...rel};
    if(versionNumber(rel.min)>versionNumber(APP_VERSION))showUpdateBanner(true);
    else if(versionNumber(rel.latest)>versionNumber(APP_VERSION))showUpdateBanner(false);
  }
  function showUpdateBanner(required){
    updateRequired=updateRequired||Boolean(required);
    let el=document.getElementById('update-banner');
    if(!el){el=document.createElement('div');el.id='update-banner';el.className='update-banner';el.setAttribute('role','alert');document.body.appendChild(el);}
    el.classList.toggle('is-required',updateRequired);
    el.innerHTML=`<div><strong>${updateRequired?'PEGS has been updated':'Update ready'}</strong><span>${updateRequired?'This copy is out of date and can no longer save. Reload to continue.':'A newer version of PEGS is available.'}</span></div><button class="primary-button compact-button" id="update-reload">${updateRequired?'Reload now':'Tap to reload'}</button>`;
    el.hidden=false;placeOverlays();
    el.querySelector('#update-reload')?.addEventListener('click',reloadForUpdate);
  }
  async function reloadForUpdate(){
    try{const reg=await navigator.serviceWorker?.getRegistration?.();await reg?.update?.();if(reg?.waiting)reg.waiting.postMessage({type:'SKIP_WAITING'});}catch(_){}
    location.reload();
  }
  async function checkReleaseAnonymously(){
    if(!backendConfigured())return;
    try{const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/rest/v1/pegs_app_release?select=min_client_version,latest_client_version,release_notes,v15_status&id=eq.1',{headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+CONFIG.supabaseAnonKey}});if(!res.ok)return;const r=(await res.json())?.[0];if(r)handleRelease({min:r.min_client_version,latest:r.latest_client_version,notes:r.release_notes,v15Status:r.v15_status});}catch(_){}
  }

  // ---- Pulling from the server: only what changed ------------------------
  async function syncFromServer({force=false,keys=null}={}){
    if(!backendConfigured()||(!teamLoggedIn()&&!commissionerLoggedIn()))return null;
    if(syncInFlight&&!force)return syncInFlight;
    const run=(async()=>{
      const m=await backendFetch('/rest/v1/rpc/pegs_sync_manifest',{method:'POST',body:'{}'});
      if(!m)return null;
      lastManifest=m;handleRelease(m.release);
      const seen=force?{}:(readJson(MANIFEST_SEEN_KEY,{})||{}),jobs=[];
      // Shared settings
      const versions=getStateVersions(),stateKeys=Object.keys(m.state||{}).filter(k=>STATE_KEY_LS[k]&&(force||keys?.includes(k)||Number(versions[k])!==Number(m.state[k])));
      if(stateKeys.length)jobs.push(pullStateKeys(stateKeys));
      const vanished=Object.keys(versions).filter(k=>STATE_KEY_LS[k]&&!(k in (m.state||{})));
      if(vanished.length){for(const k of vanished)if(!pendingSaves.has(k))localStorage.removeItem(STATE_KEY_LS[k]);const v=getStateVersions();vanished.forEach(k=>delete v[k]);writeJson(STATE_VERSIONS_KEY,v);}
      if(force||Number(m.historyHead||0)!==getHistoryHead())jobs.push(pullHistory());
      if(force||JSON.stringify(m.results||{})!==JSON.stringify(readJson(RESULTS_VERSIONS_KEY,{})))jobs.push(pullResults(m.results||{},force));
      if(force||seen.proposals!==m.proposals)jobs.push(syncProposals());
      if(force||seen.register!==m.register)jobs.push(pullRegister());
      if(force||seen.draftPools!==m.draftPools)jobs.push(loadDraftPool());
      if(force||seen.notifications!==m.notifications)jobs.push(pullNotifications());
      await Promise.all(jobs.map(j=>j.catch(e=>console.warn('PEGS sync step failed',e))));
      writeJson(MANIFEST_SEEN_KEY,{proposals:m.proposals,register:m.register,draftPools:m.draftPools,notifications:m.notifications});
      if(Number(m.pendingDelivery||0)>0)void flushNotifications();
      updateSessionUI();
      return m;
    })();
    syncInFlight=run;
    try{return await run;}finally{if(syncInFlight===run)syncInFlight=null;}
  }
  async function pullStateKeys(keys){
    const list=keys.map(k=>encodeURIComponent(k)).join(',');
    const rows=await backendFetch(`/rest/v1/pegs_state?select=key,value,version&key=in.(${list})`);
    const patch={};
    for(const row of rows||[]){
      const ls=STATE_KEY_LS[row.key];if(!ls)continue;
      if(pendingSaves.has(row.key))continue; // our own unsaved change wins locally until it is saved or refused
      const value=row.key==='season_setup'?normalizeSeasonSetup(row.value||{}):row.value;
      localStorage.setItem(ls,JSON.stringify(value??(row.key==='draft_state'||row.key.endsWith('overrides')?{}:null)));
      patch[row.key]=Number(row.version);
    }
    setStateVersions(patch);
  }
  // pullSharedState() is the name the rest of the app already uses.
  async function pullSharedState(){try{await syncFromServer();}catch(e){console.warn('Shared PEGS state unavailable',e);}}

  // ---- History -------------------------------------------------------------
  async function pullHistory(){
    const h=await backendFetch('/rest/v1/rpc/pegs_get_history',{method:'POST',body:'{}'});
    if(!h)return;
    const list=(h.actions||[]).map(r=>({...(r.action||{}),status:r.status,_id:r.id,_createdAt:r.createdAt,_proposalId:r.proposalId??null,_source:r.source,_actorTeam:r.actorTeam||null,_reversedAt:r.reversedAt||null,_reverseReason:r.reverseReason||null})).reverse();
    localStorage.setItem(COMM_ACTIONS_KEY,JSON.stringify(list));
    localStorage.setItem(HISTORY_HEAD_KEY,String(Number(h.head||0)));
  }
  // Oldest first. Records from the server carry their id; local (preview or
  // not-yet-saved) records are newest-first in storage.
  function chronologicalActions(list=getCommissionerActions()){
    return list.map((a,i)=>({a,i})).sort((x,y)=>{const ix=Number(x.a?._id||0),iy=Number(y.a?._id||0);if(ix&&iy)return ix-iy;if(ix&&!iy)return -1;if(!ix&&iy)return 1;return y.i-x.i;}).map(x=>x.a);
  }

  // ---- Round results ---------------------------------------------------------
  async function pullResults(serverVersions,force=false){
    const known=readJson(RESULTS_VERSIONS_KEY,{})||{},wanted=Object.keys(serverVersions).filter(k=>force||known[k]!==serverVersions[k]);
    const all=getSeasonResults();
    for(const k of Object.keys(known))if(!(k in serverVersions)){const [s,r]=k.split(':');if(all[s])delete all[s][r];}
    if(wanted.length){
      const rows=await callRpc('pegs_get_results',{p_keys:wanted});
      for(const row of rows||[]){const s=String(row.season),r=String(row.round);all[s]=all[s]||{};all[s][r]={...(row.result||{}),_version:row.version};}
    }
    localStorage.setItem(SEASON_RESULTS_KEY,JSON.stringify(all));
    writeJson(RESULTS_VERSIONS_KEY,serverVersions);
  }

  // ---- Saving shared settings (versioned, queued, visible status) ------------
  const pendingSaves=new Map();
  let saveWorker=null,saveStatus={state:'idle',at:null,message:''},saveRetryTimer=null;
  function setSaveStatus(state,message=''){
    saveStatus={state,at:state==='saved'?Date.now():saveStatus.at,message};
    const el=document.getElementById('save-status');if(!el)return;
    const show=commissionerLoggedIn()&&(state!=='idle');
    el.hidden=!show;
    el.className=`save-status is-${state}`;
    el.innerHTML=state==='saving'?'<span class="save-dot"></span>Saving…':state==='saved'?'<span class="save-dot"></span>Saved':state==='conflict'?'<span class="save-dot"></span>Not saved – changed elsewhere':state==='error'?'<span class="save-dot"></span>Not saved – <button type="button" id="save-retry">Retry</button>':'';
    el.title=message||'';
    el.querySelector('#save-retry')?.addEventListener('click',()=>{void runSaveQueue();});
    if(state==='saved'){clearTimeout(el._t);el._t=setTimeout(()=>{if(saveStatus.state==='saved'){el.hidden=true;}},4000);}
  }
  function queueStateSave(key,value,{force=false}={}){
    if(!backendConfigured()||!commissionerLoggedIn())return Promise.resolve(false);
    if(!STATE_KEY_LS[key])return Promise.resolve(false);
    pendingSaves.set(key,{value,force:Boolean(force||key==='live_feed')});
    setSaveStatus('saving');
    return runSaveQueue();
  }
  function runSaveQueue(){
    if(saveWorker)return saveWorker;
    clearTimeout(saveRetryTimer);
    saveWorker=(async()=>{
      let ok=true;
      while(pendingSaves.size){
        const [key,item]=pendingSaves.entries().next().value;
        setSaveStatus('saving');
        try{
          const res=await commissionerRpc('pegs_state_write',{p_changes:[{key,value:item.value,expectedVersion:getStateVersions()[key]??0,force:item.force}]});
          if(pendingSaves.get(key)===item)pendingSaves.delete(key);
          setStateVersions(res?.versions);
        }catch(e){
          const x=serverError(e);
          if(x.kind==='CONFLICT'){
            pendingSaves.delete(key);ok=false;
            await syncFromServer({force:false,keys:[key]}).catch(()=>{});
            setSaveStatus('conflict',x.message);
            toast(`Not saved: ${labelForKey(key)} was changed on another device or by a coach. Your screen now shows the latest – please check and redo your change.`);
            backgroundRefreshUi({commissioner:true});
          }else{
            ok=false;setSaveStatus('error',x.message);
            if(x.kind!=='UPDATE_REQUIRED')saveRetryTimer=setTimeout(()=>{void runSaveQueue();},15000);
            break;
          }
        }
      }
      if(ok&&!pendingSaves.size)setSaveStatus('saved');
      return ok;
    })();
    return saveWorker.finally(()=>{saveWorker=null;});
  }
  function labelForKey(key){return ({score_overrides:'score corrections',selection_overrides:'selection corrections',draft_state:'the draft',season_setup:'the season setup',live_feed:'live scores',opening_bank:'the Opening Round bank',proposal_windows:'the roster windows',scoring_snapshots:'the locked lists',player_master:'the SuperCoach player list',figurehead_overrides:'team figureheads'})[key]||key;}
  window.addEventListener('beforeunload',e=>{if(pendingSaves.size&&commissionerLoggedIn()){e.preventDefault();e.returnValue='Some changes are still saving.';}});

  // Every save function in the app goes through here.
  function persist(stateKey,value,{share=true,force=false}={}){
    const ls=STATE_KEY_LS[stateKey];
    if(captureCtx){
      if(!(ls in captureCtx.snapshot))captureCtx.snapshot[ls]=localStorage.getItem(ls);
      localStorage.setItem(ls,JSON.stringify(value));
      if(share)captureCtx.state.set(stateKey,value);
      return Promise.resolve(true);
    }
    localStorage.setItem(ls,JSON.stringify(value));
    return share?queueStateSave(stateKey,value,{force}):Promise.resolve(false);
  }
  // Older code calls pushSharedState(key, value) after saving; inside an
  // official change this is part of the same step, otherwise it is queued.
  async function pushSharedState(key,value){
    if(key==='commissioner_actions'||key==='season_results'){console.warn(`v15: ${key} is saved through official changes, not shared settings.`);return false;}
    if(!STATE_KEY_LS[key])return false;
    if(captureCtx){captureCtx.state.set(key,value);return true;}
    return queueStateSave(key,value);
  }

  // ---- Official changes: one all-or-nothing server step -----------------------
  // fn() makes the change locally using the normal save functions (and
  // addCommissionerAction / captureRoundResult). Everything it saved is sent
  // together; if the server refuses, the local change is rolled back.
  async function officialChange(meta,fn){
    if(captureCtx)throw new Error('Another change is still being applied. Please wait a moment.');
    if(backendConfigured()&&!commissionerLoggedIn())throw new Error('Commissioner login required.');
    if(backendConfigured()&&pendingSaves.size)await runSaveQueue();
    if(backendConfigured()&&updateRequired)throw new Error('This copy of PEGS is out of date. Reload to update before making changes.');
    const ctx={state:new Map(),actions:[],snapshot:{},round:null,roundUpdate:null,reverse:null,legacy:null,toasts:[],logs:[],meta};
    captureCtx=ctx;
    let result;
    try{result=await fn();}
    catch(e){captureCtx=null;rollbackCapture(ctx);throw e;}
    captureCtx=null;
    if(!backendConfigured()){ctx.toasts.forEach(t=>toast(t));return {result,undo:null,server:null};}
    const before={};for(const [k] of ctx.state)before[k]=parseSnapshot(ctx.snapshot[STATE_KEY_LS[k]]);
    const changes=[...ctx.state.entries()].map(([key,value])=>({key,value,expectedVersion:getStateVersions()[key]??0,force:key==='live_feed'}));
    const auditAction=meta.audit||null,auditDetail={...(meta.detail||{}),label:meta.label||''};
    let server;
    try{
      if(ctx.round){
        server=await commissionerRpc('pegs_finalise_round',{p_season:ctx.round.season,p_round:ctx.round.round,p_result:ctx.round.result,p_state_changes:changes,p_force:Boolean(ctx.round.force)});
        setResultsLocal(ctx.round.season,ctx.round.round,{...ctx.round.result,_version:server?.version});
      }else if(ctx.roundUpdate){
        server=await commissionerRpc('pegs_update_final_round',{p_season:ctx.roundUpdate.season,p_round:ctx.roundUpdate.round,p_result:ctx.roundUpdate.result,p_state_changes:changes,p_reason:ctx.roundUpdate.reason||'',p_expected_version:ctx.roundUpdate.expectedVersion??null});
        setResultsLocal(ctx.roundUpdate.season,ctx.roundUpdate.round,{...ctx.roundUpdate.result,_version:server?.version});
      }else if(ctx.reverse){
        server=await commissionerRpc('pegs_reverse_action',{p_action_id:ctx.reverse.id,p_expected_head:getHistoryHead(),p_reason:ctx.reverse.reason||'',p_state_changes:changes,p_reopen_proposal:true});
      }else if(ctx.legacy){
        server=await commissionerRpc('pegs_reverse_legacy',{p_key:ctx.legacy.key,p_record:ctx.legacy.record||{},p_expected_head:getHistoryHead(),p_reason:ctx.legacy.reason||''});
        if(changes.length){const more=await commissionerRpc('pegs_state_write',{p_changes:changes.map(c=>({...c,expectedVersion:getStateVersions()[c.key]??0}))});server={...server,versions:{...(server?.versions||{}),...(more?.versions||{})}};}
        if(server?.version)setStateVersions({transaction_reversals:server.version});
      }else if(ctx.actions.length){
        server=await commissionerRpc('pegs_commit_actions',{p_actions:ctx.actions,p_expected_head:getHistoryHead(),p_proposal_id:meta.proposalId??null,p_state_changes:changes,p_audit_action:auditAction||'LEAGUE_CHANGE',p_audit_detail:auditDetail,p_backup_label:meta.backupLabel||null});
      }else if(changes.length){
        server=await commissionerRpc('pegs_state_write',{p_changes:changes,p_audit_action:auditAction,p_audit_detail:auditDetail,p_backup_label:meta.backupLabel||null});
      }else server={};
    }catch(e){
      rollbackCapture(ctx);
      const x=serverError(e);
      await syncFromServer({force:x.kind==='CONFLICT'}).catch(()=>{});
      backgroundRefreshUi({commissioner:true});
      throw friendlyError(e);
    }
    setStateVersions(server?.versions);
    const sent=Boolean(changes.length||ctx.actions.length||ctx.round||ctx.roundUpdate||ctx.reverse||ctx.legacy);
    if(ctx.actions.length||ctx.round||ctx.roundUpdate||ctx.reverse||ctx.legacy)await syncFromServer().catch(()=>{});
    if(sent)setSaveStatus('saved');
    ctx.toasts.forEach(t=>toast(t));
    ctx.logs.forEach(args=>void logCommissioner(...args));
    void flushNotifications();
    const undo=sent&&!ctx.reverse&&!ctx.legacy?buildUndo(ctx,before,server):null;
    lastUndo=undo?{...undo,label:meta.label||'last change',at:Date.now()}:null;
    return {result,undo,server};
  }
  function parseSnapshot(raw){if(raw===null||raw===undefined)return null;try{return JSON.parse(raw);}catch(_){return null;}}
  function rollbackCapture(ctx){
    for(const [ls,raw] of Object.entries(ctx.snapshot)){if(raw===null)localStorage.removeItem(ls);else localStorage.setItem(ls,raw);}
  }
  function addCommissionerAction(action){
    const a={...action,status:'CONFIRMED',timestamp:action.timestamp||new Date().toISOString()};
    if(captureCtx){
      if(!(COMM_ACTIONS_KEY in captureCtx.snapshot))captureCtx.snapshot[COMM_ACTIONS_KEY]=localStorage.getItem(COMM_ACTIONS_KEY);
      const all=getCommissionerActions();all.unshift({...a,_pending:true});localStorage.setItem(COMM_ACTIONS_KEY,JSON.stringify(all));
      captureCtx.actions.push(a);return a;
    }
    if(backendConfigured())throw new Error('Internal: league changes must be made as an official change.');
    const all=getCommissionerActions();all.unshift(a);localStorage.setItem(COMM_ACTIONS_KEY,JSON.stringify(all));return a;
  }
  function captureReversal(actionId,reason=''){
    if(!captureCtx)throw new Error('Internal: reversals must be made as an official change.');
    if(!(COMM_ACTIONS_KEY in captureCtx.snapshot))captureCtx.snapshot[COMM_ACTIONS_KEY]=localStorage.getItem(COMM_ACTIONS_KEY);
    localStorage.setItem(COMM_ACTIONS_KEY,JSON.stringify(getCommissionerActions().map(a=>Number(a._id)===Number(actionId)?{...a,status:'REVERSED'}:a)));
    captureCtx.reverse={id:Number(actionId),reason};
  }
  function captureLegacyReversal(key,record,reason=''){
    if(!captureCtx)throw new Error('Internal: reversals must be made as an official change.');
    captureCtx.legacy={key,record,reason};
  }
  function setResultsLocal(season,round,result){const all=getSeasonResults(),s=String(season);all[s]=all[s]||{};if(result)all[s][String(round)]=result;else delete all[s][String(round)];localStorage.setItem(SEASON_RESULTS_KEY,JSON.stringify(all));}
  function captureRoundResult(season,round,result,{force=false,update=false,reason='',expectedVersion=null}={}){
    if(result&&typeof result==='object'&&'_version' in result){if(expectedVersion===null)expectedVersion=result._version;result={...result};delete result._version;}
    if(captureCtx){
      if(!(SEASON_RESULTS_KEY in captureCtx.snapshot))captureCtx.snapshot[SEASON_RESULTS_KEY]=localStorage.getItem(SEASON_RESULTS_KEY);
      if(update)captureCtx.roundUpdate={season:Number(season),round:Number(round),result,reason,expectedVersion};
      else captureCtx.round={season:Number(season),round:Number(round),result,force};
    }else if(backendConfigured())throw new Error('Internal: round results must be saved as an official change.');
    setResultsLocal(season,round,result);
  }
  // Undo = the exact opposite server step, only while nothing else has changed.
  function buildUndo(ctx,before,server){
    if(!server)return null;
    const versionsAfter={...(server.versions||{})},restore=Object.entries(before).map(([key,value])=>({key,value:value===null?{}:value,expectedVersion:versionsAfter[key]})).filter(x=>x.expectedVersion);
    if(ctx.round){const {season,round}=ctx.round;return {kind:'round',run:()=>commissionerRpc('pegs_unfinalise_round',{p_season:season,p_round:round,p_state_changes:restore,p_reason:'Undo'})};}
    if(ctx.actions.length&&Array.isArray(server.actionIds)){
      const ids=[...server.actionIds].reverse();
      return {kind:'actions',run:async()=>{let head=Number(server.head||getHistoryHead());for(let i=0;i<ids.length;i++){const r=await commissionerRpc('pegs_reverse_action',{p_action_id:ids[i],p_expected_head:head,p_reason:'Undo',p_state_changes:i===ids.length-1?restore:[],p_reopen_proposal:true});head=Number(r?.head||head);}}};
    }
    if(restore.length)return {kind:'state',run:()=>commissionerRpc('pegs_state_write',{p_changes:restore,p_audit_action:'CHANGE_UNDONE',p_audit_detail:{label:ctx.meta?.label||''}})};
    return null;
  }
  async function runUndo(undo){
    if(!undo)return;
    try{await undo.run();lastUndo=null;await syncFromServer({force:true});toast('Undone. Everything is back the way it was.');}
    catch(e){const x=serverError(e);toast(x.kind==='CONFLICT'?'Can’t undo automatically: something else has changed since. Use Backups to restore an earlier point.':x.message);await syncFromServer().catch(()=>{});}
    render();if(commissionerDialog?.open)renderCommissionerControls();
  }
  // Wrap an existing Commissioner button handler as one official change.
  function officialHandler(meta,fn){
    return async(...args)=>{
      try{const out=await officialChange(typeof meta==='function'?meta(...args):meta,()=>fn(...args));if(out?.undo)offerUndo(out.undo,(typeof meta==='function'?meta(...args):meta).label);}
      catch(e){toast(e.message||'That change could not be saved.');}
      finally{render();if(commissionerDialog?.open)renderCommissionerControls();}
    };
  }
  function offerUndo(undo,label){
    if(!undo)return;
    const el=document.getElementById('undo-bar')||(()=>{const d=document.createElement('div');d.id='undo-bar';d.className='undo-bar';d.setAttribute('role','status');document.body.appendChild(d);return d;})();
    el.innerHTML=`<span>${esc(label||'Change saved')}</span><button type="button" class="undo-button">Undo</button>`;
    el.hidden=false;el.classList.add('is-visible');placeOverlays();
    clearTimeout(el._t);el._t=setTimeout(()=>{el.classList.remove('is-visible');el.hidden=true;},30000);
    el.querySelector('.undo-button').addEventListener('click',()=>{el.classList.remove('is-visible');el.hidden=true;void runUndo(undo);},{once:true});
  }

  // ---- Player register: one ID per player, every spelling ---------------------
  async function pullRegister(){
    const [players,aliases]=await Promise.all([
      backendFetch('/rest/v1/pegs_players?select=id,name,club,sc_name&order=id'),
      backendFetch('/rest/v1/pegs_player_aliases?select=alias_key,club,alias,player_id,source')
    ]);
    writeJson(REGISTER_KEY,{players:players||[],aliases:aliases||[],at:Date.now()});registerIndexCache=null;
  }
  function registerIndex(){
    if(registerIndexCache)return registerIndexCache;
    const reg=readJson(REGISTER_KEY,{players:[],aliases:[]})||{players:[],aliases:[]};
    const byId=new Map((reg.players||[]).map(p=>[p.id,{...p,aliases:[]}])),byAlias=new Map();
    for(const a of reg.aliases||[]){const p=byId.get(a.player_id);if(!p)continue;p.aliases.push(a);byAlias.set(`${a.alias_key}|${a.club||''}`,a.player_id);if(!byAlias.has(`${a.alias_key}|*`))byAlias.set(`${a.alias_key}|*`,a.player_id);}
    registerIndexCache={byId,byAlias,size:byId.size};return registerIndexCache;
  }
  function registerPlayerFor(name,club=''){
    const idx=registerIndex(),k=nameKey(name),code=normalizeAflCode(club);
    const id=idx.byAlias.get(`${k}|${code}`)||idx.byAlias.get(`${k}|`)||(!code?idx.byAlias.get(`${k}|*`):null);
    return id?idx.byId.get(id)||null:null;
  }
  // Every known spelling (as name keys) for a player.
  function playerNameKeys(name,club=''){
    const p=registerPlayerFor(name,club),out=new Set([nameKey(name)]);
    if(p){out.add(nameKey(p.name));if(p.sc_name)out.add(nameKey(p.sc_name));for(const a of p.aliases)out.add(a.alias_key);}
    return [...out].filter(Boolean);
  }
  function registerScName(name,club=''){const p=registerPlayerFor(name,club);return p?.sc_name||'';}
  function sameRegisteredPlayer(a,b,club=''){if(nameKey(a)===nameKey(b))return true;const keys=new Set(playerNameKeys(a,club));return keys.has(nameKey(b));}
  // Live-feed record for a rostered player, trying every known spelling.
  const feedIndexCache=new WeakMap();
  function feedIndex(feed){
    if(!feed?.players)return new Map();
    let m=feedIndexCache.get(feed.players);if(m)return m;
    m=new Map();for(const [k,rec] of Object.entries(feed.players)){const key=k.replace(/ /g,'');if(!m.has(key))m.set(key,[]);m.get(key).push(rec);}
    feedIndexCache.set(feed.players,m);return m;
  }
  function feedRecordFor(name,club='',feed=getLiveFeed()){
    const idx=feedIndex(feed),code=normalizeAflCode(club);
    for(const k of playerNameKeys(name,club)){
      const recs=idx.get(k);if(!recs?.length)continue;
      if(recs.length===1||!code)return recs[0];
      return recs.find(r=>normalizeAflCode(r.club)===code)||recs[0];
    }
    return null;
  }
  function clubPlayedInFeed(club,feed=getLiveFeed()){
    const code=normalizeAflCode(club);if(!code)return null;
    const g=(feed.games||[]).find(x=>normalizeAflCode(x.home)===code||normalizeAflCode(x.away)===code);
    return g?{status:String(g.status||'').toUpperCase(),home:g.home,away:g.away}:null;
  }

  // ---- Logging out clears this device's copy of league data -------------------
  function clearLeagueCache(){
    for(const k of LEAGUE_CACHE_KEYS)localStorage.removeItem(k);
    registerIndexCache=null;healthCache=null;lastManifest=null;draftPoolCache=null;proposalCache=[];
    try{caches?.delete?.('pegs-league-data-v15');}catch(_){}
  }
  // =====================================================================
  // PEGS v15 screens: notifications, the three-step review, Today,
  // Players, Activity, the upgrade wizard and account settings.
  // =====================================================================
  // Toasts, the update banner and Undo must stay usable above an open modal
  // (a modal dialog makes everything outside it inert), so they move into it.
  function overlayHost(){let open=[];try{open=[...document.querySelectorAll('dialog[open]')].filter(d=>d.matches(':modal'));}catch(_){open=[...document.querySelectorAll('dialog[open]')];}return open.at(-1)||document.body;}
  function placeOverlays(){const host=overlayHost();for(const el of [document.getElementById('update-banner'),document.getElementById('undo-bar'),toastEl])if(el&&el.parentElement!==host)host.appendChild(el);}
  (()=>{const show=HTMLDialogElement.prototype.showModal;if(show&&!show._pegs){const wrapped=function(...a){const r=show.apply(this,a);placeOverlays();return r;};wrapped._pegs=true;HTMLDialogElement.prototype.showModal=wrapped;}document.addEventListener('close',()=>setTimeout(placeOverlays,0),true);})();
  function relTime(iso){
    const t=Date.parse(iso||'');if(!Number.isFinite(t))return 'never';
    const s=Math.max(0,Math.round((Date.now()-t)/1000));
    if(s<45)return `${s} s ago`;if(s<5400)return `${Math.round(s/60)} min ago`;if(s<129600)return `${Math.round(s/3600)} h ago`;return `${Math.round(s/86400)} days ago`;
  }
  function functionUrl(fn){return `${CONFIG.supabaseUrl.replace(/\/$/,'')}/functions/v1/${encodeURIComponent(fn)}`;}
  async function callFunction(fn,body={},mode='auto'){
    const token=mode==='commissioner'?await commissionerAccessToken():(backendToken()||commissionerBackendToken());
    if(!token)throw new Error('Sign in first.');
    const res=await fetch(functionUrl(fn),{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data?.error||`HTTP ${res.status}`);
    return data;
  }

  // ---- Notifications -------------------------------------------------------
  async function pullNotifications(){
    const path='/rest/v1/pegs_notifications?select=id,created_at,audience,team_key,category,title,body,url&order=id.desc&limit=60';
    const lists=[];
    if(teamLoggedIn())lists.push(backendFetch(path,{},true,'team').catch(()=>[]));
    if(commissionerLoggedIn())lists.push(backendFetch(path,{},true,'commissioner').catch(()=>[]));
    const merged=new Map();for(const rows of await Promise.all(lists))for(const n of rows||[])merged.set(n.id,n);
    writeJson(NOTIFICATIONS_KEY,[...merged.values()].sort((a,b)=>b.id-a.id).slice(0,60));
    renderBell();
  }
  function notificationsList(){return readJson(NOTIFICATIONS_KEY,[])||[];}
  function unreadNotifications(){const seen=Number(localStorage.getItem(NOTIFICATIONS_SEEN_KEY)||0);return notificationsList().filter(n=>Number(n.id)>seen);}
  function renderBell(){
    const btn=document.getElementById('open-notifications');if(!btn)return;
    btn.hidden=!(teamLoggedIn()||commissionerLoggedIn());
    const n=unreadNotifications().length,badge=btn.querySelector('.bell-count');
    if(badge){badge.hidden=!n;badge.textContent=n>9?'9+':String(n);}
    btn.setAttribute('aria-label',n?`Notifications, ${n} new`:'Notifications');
  }
  function openNotifications(){
    const dlg=document.getElementById('notifications-dialog'),body=document.getElementById('notifications-content');if(!dlg||!body)return;
    const list=notificationsList(),seen=Number(localStorage.getItem(NOTIFICATIONS_SEEN_KEY)||0);
    body.innerHTML=`<div class="commissioner-body">${list.length?`<ul class="notification-list">${list.map(n=>`<li class="notification-item ${Number(n.id)>seen?'is-new':''}"><button type="button" data-notification-url="${esc(n.url||'#home')}"><span class="notification-cat cat-${esc(n.category)}" aria-hidden="true"></span><span><strong>${esc(n.title)}</strong><small>${esc(n.body)}</small><time datetime="${esc(n.created_at)}">${relTime(n.created_at)}</time></span></button></li>`).join('')}</ul>`:'<div class="empty">Nothing yet. Trade offers, approvals, your draft pick and round results will appear here.</div>'}<div class="button-row" style="margin-top:14px"><button class="secondary-button" id="notification-settings-open">Notification settings</button></div></div>`;
    if(list.length)localStorage.setItem(NOTIFICATIONS_SEEN_KEY,String(list[0].id));renderBell();
    body.querySelectorAll('[data-notification-url]').forEach(b=>b.addEventListener('click',()=>{dismissDialog(dlg);const url=String(b.dataset.notificationUrl||'#home');location.hash=url.startsWith('#')?url:'#home';}));
    body.querySelector('#notification-settings-open')?.addEventListener('click',()=>{dismissDialog(dlg);openAccountSettings('notifications');});
    if(!dlg.open)dlg.showModal();
  }
  async function flushNotifications(force=false){
    if(!backendConfigured()||(!teamLoggedIn()&&!commissionerLoggedIn()))return;
    if(!force&&Date.now()-notificationsFlushAt<20000)return;
    notificationsFlushAt=Date.now();
    try{await callFunction('pegs-notify',{action:'flush',site:location.origin+location.pathname});}catch(e){console.warn('Notification delivery deferred',e);}
  }
  function isIosBrowserTab(){const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const standalone=window.matchMedia?.('(display-mode: standalone)')?.matches||navigator.standalone===true;return ios&&!standalone;}
  function b64urlBytes(s){const t=String(s).replace(/-/g,'+').replace(/_/g,'/'),bin=atob(t+'==='.slice((t.length+3)%4));return Uint8Array.from(bin,c=>c.charCodeAt(0));}
  async function pushPublicKey(){let key=await callRpc('pegs_push_public_key',{}).catch(()=>null);if(!key){const r=await callFunction('pegs-notify',{action:'public-key'});key=r.publicKey;}if(!key)throw new Error('Phone notifications are not set up on the server yet.');return key;}
  async function enablePush(){
    if(isIosBrowserTab())throw new Error('On iPhone, add PEGS to your Home Screen first (Share → Add to Home Screen), then open it from there and turn notifications on.');
    if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))throw new Error('This browser can’t show phone notifications. You can use email instead.');
    const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('Notifications are blocked for PEGS in this browser’s settings.');
    const reg=await navigator.serviceWorker.ready,key=await pushPublicKey(),appKey=b64urlBytes(key);
    let sub=await reg.pushManager.getSubscription();
    if(sub){const old=sub.options?.applicationServerKey?new Uint8Array(sub.options.applicationServerKey):null;if(old&&(old.length!==appKey.length||old.some((b,i)=>b!==appKey[i]))){await sub.unsubscribe();sub=null;}}
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:appKey});
    const j=sub.toJSON();
    await callRpc('pegs_push_subscribe',{p_endpoint:j.endpoint,p_p256dh:j.keys?.p256dh||'',p_auth:j.keys?.auth||'',p_user_agent:navigator.userAgent});
    return true;
  }
  async function disablePush(){const reg=await navigator.serviceWorker?.getRegistration?.();const sub=await reg?.pushManager?.getSubscription?.();if(sub){await callRpc('pegs_push_unsubscribe',{p_endpoint:sub.endpoint}).catch(()=>{});await sub.unsubscribe().catch(()=>{});}}
  async function pushEnabledHere(){try{const reg=await navigator.serviceWorker?.getRegistration?.();return Boolean(await reg?.pushManager?.getSubscription?.())&&Notification.permission==='granted';}catch(_){return false;}}

  // ---- Account settings (coaches) -------------------------------------------
  const NOTIFY_CATEGORIES=[['trade','Trade offers and answers'],['approval','Commissioner decisions'],['draft','Draft – when you’re on the clock'],['results','Round results'],['window','Roster windows opening and closing']];
  async function openAccountSettings(section=''){
    const dlg=document.getElementById('settings-dialog'),body=document.getElementById('settings-content');if(!dlg||!body)return;
    body.innerHTML='<div class="commissioner-body"><div class="empty">Loading your settings…</div></div>';
    if(!dlg.open)dlg.showModal();
    let prefs={email:'',emailEnabled:false,pushEnabled:true,categories:{}};
    // What the notification sender can do: email only when the Commissioner has set it up.
    const [loaded,sender]=await Promise.all([callRpc('pegs_get_notification_prefs',{},teamLoggedIn()?'team':'commissioner').catch(()=>null),callFunction('pegs-notify',{action:'status'}).catch(()=>null)]);
    if(loaded)prefs=loaded;
    const pushOn=await pushEnabledHere(),cats=prefs.categories||{},isTeam=teamLoggedIn(),remembered=Boolean(localStorage.getItem(REMEMBER_KEY));
    const emailReady=sender?.email===true,showEmail=emailReady||Boolean(prefs.emailEnabled);
    const senderNote=!isTeam&&!sender?'<div class="notice amber" style="margin-top:12px"><strong>Notifications are saved but not sent yet.</strong> Deploy the pegs-notify function (install guide, step 3).</div>':!isTeam&&!emailReady?'<p class="settings-help">Email backup is off for this league. To offer it, add an email sender to pegs-notify (see SUPABASE_EDGE_FUNCTION_INSTRUCTIONS.txt).</p>':'';
    body.innerHTML=`<div class="commissioner-body settings-body">
      <section class="settings-section" id="settings-notifications"><h3>Notifications</h3>
        <div class="settings-row"><div><strong>Phone notifications</strong><small>${isIosBrowserTab()?'On iPhone: add PEGS to your Home Screen, open it from there, then turn this on.':'Alerts on this device, even when PEGS is closed.'}</small></div><button class="${pushOn?'secondary-button':'primary-button'} compact-button" id="settings-push-toggle" aria-pressed="${pushOn}">${pushOn?'Turn off':'Turn on'}</button></div>
        ${showEmail?`<div class="field-group" style="margin-top:12px"><label for="settings-email">Email (optional backup)</label><input class="search-input" id="settings-email" type="email" autocomplete="email" value="${esc(prefs.email||'')}" placeholder="you@example.com"></div>
        <label class="check-row"><input type="checkbox" id="settings-email-enabled" ${prefs.emailEnabled?'checked':''}><span>Also email me</span></label>${emailReady?'':'<p class="settings-help">Email is switched off for this league at the moment, so nothing will be emailed.</p>'}`:''}${senderNote}
        <fieldset class="settings-cats"><legend>Tell me about</legend>${NOTIFY_CATEGORIES.map(([k,label])=>`<label class="check-row"><input type="checkbox" data-notify-cat="${k}" ${cats[k]!==false?'checked':''}><span>${esc(label)}</span></label>`).join('')}</fieldset>
        <div class="button-row"><button class="primary-button" id="settings-save-notifications">Save notification settings</button></div>
      </section>
      ${isTeam?`<section class="settings-section" id="settings-password"><h3>Password</h3><p class="settings-help">Choose a password of at least 10 characters. Capital letters count.</p>
        <div class="form-grid"><div class="field-group"><label for="settings-current-password">Current password</label><input class="search-input" id="settings-current-password" type="password" autocomplete="current-password"></div>
        <div class="field-group"><label for="settings-new-password">New password</label><input class="search-input" id="settings-new-password" type="password" autocomplete="new-password" minlength="10"></div>
        <div class="field-group"><label for="settings-new-password2">New password again</label><input class="search-input" id="settings-new-password2" type="password" autocomplete="new-password" minlength="10"></div></div>
        <div class="button-row"><button class="primary-button" id="settings-change-password">Change password</button></div></section>
      <section class="settings-section"><h3>This device</h3><label class="check-row"><input type="checkbox" id="settings-keep-signed-in" ${remembered?'checked':''}><span><strong>Keep me signed in on this device</strong><small>No password is stored. Turn this off on a shared device.</small></span></label></section>`:''}
      <p class="settings-version">PEGS version ${esc(APP_VERSION)}</p>
    </div>`;
    if(section)body.querySelector(`#settings-${section}`)?.scrollIntoView({block:'start'});
    body.querySelector('#settings-push-toggle')?.addEventListener('click',async e=>{const btn=e.currentTarget;btn.disabled=true;try{if(await pushEnabledHere()){await disablePush();toast('Phone notifications turned off for this device.');}else{await enablePush();toast('Phone notifications are on for this device.');}}catch(err){toast(err.message||'Could not change phone notifications.');}finally{btn.disabled=false;void openAccountSettings();}});
    body.querySelector('#settings-save-notifications')?.addEventListener('click',async()=>{
      const categories={};body.querySelectorAll('[data-notify-cat]').forEach(el=>{categories[el.dataset.notifyCat]=el.checked;});
      const emailBox=body.querySelector('#settings-email'),email=emailBox?String(emailBox.value||'').trim():String(prefs.email||''),emailEnabled=emailBox?Boolean(body.querySelector('#settings-email-enabled')?.checked):Boolean(prefs.emailEnabled);
      if(emailEnabled&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast('Enter a valid email address, or untick “Also email me”.');return;}
      try{await callRpc('pegs_set_notification_prefs',{p_prefs:{email,emailEnabled,pushEnabled:true,categories}},teamLoggedIn()?'team':'commissioner');toast('Notification settings saved.');}catch(err){toast(serverError(err).message);}
    });
    body.querySelector('#settings-change-password')?.addEventListener('click',async()=>{
      const cur=String(body.querySelector('#settings-current-password')?.value||''),a=String(body.querySelector('#settings-new-password')?.value||''),b=String(body.querySelector('#settings-new-password2')?.value||'');
      if(a.length<10){toast('Use at least 10 characters for your new password.');return;}
      if(a!==b){toast('The two new passwords don’t match.');return;}
      if(a.toUpperCase()===cur.toUpperCase()){toast('Choose a password different from your current one.');return;}
      try{await changeOwnPassword(cur,a);toast('Password changed. Use your new password next time you sign in.');void openAccountSettings();}catch(err){toast(err.message||'Password could not be changed.');}
    });
    body.querySelector('#settings-keep-signed-in')?.addEventListener('change',e=>{setKeepSignedIn(e.currentTarget.checked);toast(e.currentTarget.checked?'You’ll stay signed in on this device.':'You’ll be asked to sign in next time.');});
  }
  async function changeOwnPassword(current,next){
    const email=teamAuthEmail(loggedTeamKey());
    const check=async pw=>{const r=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});return r.ok?await r.json():null;};
    const ok=await check(current)||(current!==current.toUpperCase()?await check(current.toUpperCase()):null);
    if(!ok)throw new Error('Your current password is not correct.');
    const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/auth/v1/user',{method:'PUT',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+ok.access_token,'Content-Type':'application/json'},body:JSON.stringify({password:next})});
    if(!res.ok){const t=await res.text();throw new Error(/weak|short|length/i.test(t)?'That password is too short or too common. Try a longer one.':backendErrorText(t,res.status));}
  }

  // ---- Keep me signed in (refresh token, never the password) ------------------
  function authStore(){return localStorage.getItem(REMEMBER_KEY)?localStorage:sessionStorage;}
  function setKeepSignedIn(on){
    const keys=[BACKEND_TOKEN_KEY,BACKEND_REFRESH_KEY,IDENTITY_KEY];
    if(on){localStorage.setItem(REMEMBER_KEY,'1');for(const k of keys){const v=sessionStorage.getItem(k);if(v!==null)localStorage.setItem(k,v);sessionStorage.removeItem(k);}}
    else{for(const k of keys){const v=localStorage.getItem(k);if(v!==null)sessionStorage.setItem(k,v);localStorage.removeItem(k);}localStorage.removeItem(REMEMBER_KEY);}
  }

  // ---- Three steps for every big action: checks → preview → confirm ----------
  function reviewFlow({title,intro='',checks=async()=>[],preview=async()=>'',confirmLabel='Confirm',confirmNote='A restore point is saved automatically, and you can undo straight afterwards.',run}){
    const dlg=document.getElementById('review-dialog'),body=document.getElementById('review-content'),head=document.getElementById('review-title');
    if(!dlg||!body)return Promise.resolve(false);
    if(head)head.textContent=title;
    let checkResults=[],previewHtml='';
    const steps=['Check','Preview','Confirm'];
    const stepper=i=>`<ol class="review-steps" aria-label="Progress">${steps.map((s,n)=>`<li class="${n<i?'done':n===i?'current':''}" ${n===i?'aria-current="step"':''}><span>${n+1}</span>${s}</li>`).join('')}</ol>`;
    return new Promise(resolve=>{
      let settled=false;const finish=v=>{if(settled)return;settled=true;resolve(v);};
      dlg.addEventListener('close',()=>finish(false),{once:true});
      const show=html=>{body.innerHTML=html;body.querySelector('[data-review-close]')?.addEventListener('click',()=>dismissDialog(dlg));};
      const step1=async()=>{
        show(`${stepper(0)}<div class="review-body">${intro?`<p class="review-intro">${intro}</p>`:''}<div class="review-loading" role="status">Checking…</div></div>`);
        try{checkResults=await checks();}catch(e){checkResults=[{ok:false,label:'Checks could not run',detail:serverError(e).message}];}
        const blocking=checkResults.filter(c=>!c.ok&&c.blocking!==false);
        show(`${stepper(0)}<div class="review-body">${intro?`<p class="review-intro">${intro}</p>`:''}<ul class="check-list">${checkResults.map(c=>`<li class="${c.ok?'ok':c.blocking===false?'warn':'bad'}"><span class="check-icon" aria-hidden="true">${c.ok?'✓':c.blocking===false?'!':'✕'}</span><span><strong>${esc(c.label)}</strong>${c.detail?`<small>${esc(c.detail)}</small>`:''}</span></li>`).join('')||'<li class="ok"><span class="check-icon">✓</span><span><strong>Everything checks out</strong></span></li>'}</ul>
          ${blocking.length?`<div class="notice danger" style="margin-top:12px"><strong>Can’t continue yet.</strong> Fix the item${blocking.length===1?'':'s'} marked ✕ first.</div>`:''}</div>
          <div class="review-actions"><button class="secondary-button" data-review-close>${blocking.length?'Close':'Cancel'}</button>${blocking.length?'':'<button class="primary-button" data-review-next>Continue</button>'}</div>`);
        body.querySelector('[data-review-next]')?.addEventListener('click',()=>void step2());
        body.querySelector('[data-review-next]')?.focus();
      };
      const step2=async()=>{
        show(`${stepper(1)}<div class="review-body"><div class="review-loading" role="status">Preparing the preview…</div></div>`);
        try{previewHtml=await preview();}catch(e){previewHtml=`<div class="notice danger">${esc(serverError(e).message)}</div>`;}
        show(`${stepper(1)}<div class="review-body"><h3 class="review-sub">What will change</h3>${previewHtml||'<p>No visible changes.</p>'}</div><div class="review-actions"><button class="secondary-button" data-review-back>Back</button><button class="primary-button" data-review-next>Continue</button></div>`);
        body.querySelector('[data-review-back]')?.addEventListener('click',()=>void step1());
        body.querySelector('[data-review-next]')?.addEventListener('click',()=>step3());
        body.querySelector('[data-review-next]')?.focus();
      };
      const step3=()=>{
        show(`${stepper(2)}<div class="review-body"><h3 class="review-sub">${esc(title)}</h3><p>${esc(confirmNote)}</p></div><div class="review-actions"><button class="secondary-button" data-review-back>Back</button><button class="primary-button" data-review-confirm>${esc(confirmLabel)}</button></div>`);
        body.querySelector('[data-review-back]')?.addEventListener('click',()=>void step2());
        const btn=body.querySelector('[data-review-confirm]');btn?.focus();
        btn?.addEventListener('click',async()=>{
          btn.disabled=true;btn.textContent='Saving…';
          try{
            const out=await run();
            const undo=out?.undo||null,message=out?.message||'Done.';
            show(`<div class="review-body review-done" role="status"><div class="review-done-icon" aria-hidden="true">✓</div><h3>${esc(message)}</h3><p>${undo?'Changed your mind? You can undo this now.':'Saved.'}</p></div><div class="review-actions">${undo?'<button class="secondary-button" data-review-undo>Undo</button>':''}<button class="primary-button" data-review-close>Close</button></div>`);
            body.querySelector('[data-review-undo]')?.addEventListener('click',async e=>{e.currentTarget.disabled=true;await runUndo(undo);dismissDialog(dlg);});
            finish(true);
          }catch(e){
            show(`<div class="review-body"><div class="notice danger"><strong>Not saved.</strong> ${esc(e.message||'Something went wrong.')}</div><p>Nothing was changed.</p></div><div class="review-actions"><button class="secondary-button" data-review-close>Close</button><button class="primary-button" data-review-retry>Check again</button></div>`);
            body.querySelector('[data-review-retry]')?.addEventListener('click',()=>void step1());
          }
        });
      };
      if(!dlg.open)dlg.showModal();
      void step1();
    });
  }
  function rosterDiffHtml(beforeRosters,afterRosters,teams){
    return teams.filter(Boolean).map(k=>{
      const b=beforeRosters[k]||[],a=afterRosters[k]||[],bk=new Map(b.map(p=>[p.player,p])),ak=new Map(a.map(p=>[p.player,p]));
      const added=a.filter(p=>!bk.has(p.player)),removed=b.filter(p=>!ak.has(p.player)),changed=a.filter(p=>bk.has(p.player)&&JSON.stringify([bk.get(p.player).contract,bk.get(p.player).salary,bk.get(p.player).status,bk.get(p.player).position])!==JSON.stringify([p.contract,p.salary,p.status,p.position]));
      const sb=rosterSummary(b),sa=rosterSummary(a),legal=rosterIsLegal(a);
      return `<div class="diff-team"><div class="diff-team-head">${teamIdentity(k,'sm')}<span class="badge ${legal?'green':'red'}">${legal?'Within the rules':'Breaks the rules'}</span></div>
        <ul class="diff-list">${added.map(p=>`<li class="add">+ ${esc(p.player)} <small>${esc(p.position||'')} · ${money(p.salary)}</small></li>`).join('')}${removed.map(p=>`<li class="remove">− ${esc(p.player)} <small>${esc(p.position||'')} · ${money(p.salary)}</small></li>`).join('')}${changed.map(p=>`<li class="change">~ ${esc(p.player)} <small>${esc(bk.get(p.player).contract)} ${money(bk.get(p.player).salary)} → ${esc(p.contract)} ${money(p.salary)} · ${esc(p.status)}</small></li>`).join('')||''}</ul>
        <small class="diff-caps">Main contracts ${compactMoney(sb.caps.main)} → <strong>${compactMoney(sa.caps.main)}</strong> of ${compactMoney(D.rules.mainContractCap)} · Field ${sb.counts.field} → <strong>${sa.counts.field}</strong> players</small></div>`;
    }).join('');
  }

  async function authApi(path,{method='GET',body=null,token=null}={}){
    const res=await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/auth/v1'+path,{method,headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+(token||await commissionerAccessToken()),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    const text=await res.text();let data={};try{data=text?JSON.parse(text):{};}catch(_){data={msg:text};}
    if(!res.ok)throw new Error(data.msg||data.message||data.error_description||data.error||`HTTP ${res.status}`);
    return data;
  }

  // ---- League health ---------------------------------------------------------
  function missingScores(round=effectiveCurrentRound()){
    const out=[];if(!activeSeasonSetup())return out;
    for(const t of D.teams){for(const p of calcTeamRound(round,t.key).players){if(p.availability==='MISSING')out.push({team:t.key,player:p.player,club:p.club,round});}}
    return out;
  }
  async function loadHealth(force=false){
    if(!backendConfigured()||!commissionerLoggedIn())return null;
    if(healthCache&&!force&&Date.now()-healthCache._at<60000)return healthCache;
    const [h,auth]=await Promise.all([commissionerRpc('pegs_health',{}),backendFetch('/rest/v1/pegs_roster_authority?select=team_key,roster',{},true,'commissioner').catch(()=>[])]);
    const server=Object.fromEntries((auth||[]).map(r=>[r.team_key,r.roster])),mine=effectiveRosters(),sig=rows=>JSON.stringify([...(rows||[])].map(p=>[nameKey(p.player),String(p.contract||''),Number(p.salary||0),String(p.position||'').toUpperCase(),String(p.status||''),Number(p.contractEnd||0)]).sort());
    const websiteDiff=v15Ready()?D.teams.map(t=>t.key).filter(k=>sig(server[k])!==sig(mine[k])):[];
    healthCache={...h,websiteDiff,_at:Date.now()};
    return healthCache;
  }
  // After the upgrade the league files live privately in Supabase. If the old
  // public copies are still on the website, anyone with the address can read them.
  function isLocalPreview(){return location.protocol==='file:'||/^(localhost|127\.|\[::1\]|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/i.test(location.hostname);}
  async function publicDataFiles(){
    if(!v15Ready()||isLocalPreview())return null;   // checked on the live site only
    const found=await Promise.all(['league-data.js','legacy-archive-data.js'].map(async f=>{try{const r=await fetch(f,{method:'HEAD',cache:'no-store'});return r.ok?f:'';}catch(_){return '';}}));
    return found.filter(Boolean);
  }
  function healthChecks(h){
    if(!h)return [];
    const cycle=rosterCycleState(),windowOpen=['PRESEASON_WINDOW_OPEN','MIDSEASON_WINDOW_OPEN'].includes(cycle.phase),illegal=(h.teams||[]).filter(t=>!t.legal).map(t=>team(t.team).owner);
    const latest=h.release?.latest||APP_VERSION,old=(h.clients||[]).filter(c=>versionNumber(c.version)<versionNumber(latest)),missing=missingScores(),backupAge=h.lastBackup?.at?(Date.now()-Date.parse(h.lastBackup.at))/86400000:Infinity;
    return [
      {ok:!(h.duplicates||[]).length,label:'No player is on two teams',detail:(h.duplicates||[]).map(d=>d.message).join(' ')},
      {ok:!illegal.length,warn:windowOpen,label:'Every team is within the rules',detail:illegal.length?`${illegal.join(', ')} ${illegal.length===1?'is':'are'} over a cap or list limit${windowOpen?' (normal while the roster window is open – they must fix it before it closes)':''}.`:''},
      {ok:!(h.historyDifferences||[]).length&&!(h.websiteDiff||[]).length&&!h.rebuildError,label:'Server and history agree',detail:h.rebuildError?h.rebuildError:[...(h.historyDifferences||[]).map(d=>d.team),...(h.websiteDiff||[])].length?`Lists to check: ${[...new Set([...(h.historyDifferences||[]).map(d=>team(d.team).owner),...(h.websiteDiff||[]).map(k=>team(k).owner)])].join(', ')}. Reload the page; if it stays, contact support.`:''},
      {ok:!missing.length,warn:true,label:'Every score is matched',detail:missing.length?`${missing.length} rostered player${missing.length===1?' has':'s have'} no score although their club played: ${missing.slice(0,5).map(m=>m.player).join(', ')}${missing.length>5?'…':''}. Fix on the Players page.`:''},
      {ok:!old.length,warn:true,label:'Everyone is on the current version',detail:old.length?`${old.map(c=>c.teamKey?team(c.teamKey).owner:'Commissioner').join(', ')} last used an older version. They’ll be asked to reload.`:`${(h.clients||[]).length} device${(h.clients||[]).length===1?'':'s'} seen on ${latest}.`},
      {ok:backupAge<8,warn:true,label:'Recent restore point',detail:h.lastBackup?`Last saved ${relTime(h.lastBackup.at)} – ${h.lastBackup.label||h.lastBackup.reason}.`:'No restore point yet. Create one under Backups.'},
      {ok:(h.notifications?.failed||0)===0,warn:true,label:'Notifications are being delivered',detail:h.notifications?`${h.notifications.subscriptions} device${h.notifications.subscriptions===1?'':'s'} signed up for alerts${h.notifications.pending?` · ${h.notifications.pending} waiting`:''}${h.notifications.failed?` · ${h.notifications.failed} failed this week`:''}.`:''}

    ];
  }
  function healthListHtml(checks){
    return `<ul class="health-list">${checks.map(c=>`<li class="${c.ok?'ok':c.warn?'warn':'bad'}"><span class="check-icon" aria-hidden="true">${c.ok?'✓':c.warn?'!':'✕'}</span><span><strong>${esc(c.label)}</strong>${c.detail?`<small>${esc(c.detail)}</small>`:''}</span></li>`).join('')}</ul>`;
  }

  // ---- Today: the Commissioner's home -----------------------------------------
  function nextCommissionerJob(){
    if(backendConfigured()&&!v15Ready())return {tone:'amber',title:'Finish the v15 upgrade',text:'One-time step: PEGS copies the league baseline to the server and checks every list matches before switching on the new safety checks.',button:'Start the upgrade',action:'upgrade'};
    const ds=getDraftState(),cycle=rosterCycleState(),setup=activeSeasonSetup(),waiting=proposalCache.filter(p=>p.status==='AWAITING_COMMISSIONER'&&p.type!=='DRAFT_PICK');
    if(ds.active)return {title:`${ds.type||'Draft'} is live`,text:`Pick ${Number(ds.currentPick||1)}: ${team(currentDraftTeam(ds)).name} is on the clock.`,button:'Open the draft',action:'tab:draft'};
    if(waiting.length)return {tone:'amber',title:`${waiting.length} request${waiting.length===1?'':'s'} waiting for you`,text:waiting.slice(0,3).map(p=>`${proposalTypeLabel(p)} – ${team(p.proposerTeam).owner}`).join(' · '),button:'Review requests',action:'tab:approvals'};
    if(['PRESEASON_LIST_PENDING','MIDSEASON_LIST_PENDING'].includes(cycle.phase))return {title:'Capture the SuperCoach player list',text:`The ${cycle.phase.startsWith('MID')?'mid-season':'pre-season'} roster window opens once the current SuperCoach list is captured and confirmed.`,button:'Open roster cycle',action:'tab:windows'};
    if(['PRESEASON_WINDOW_OPEN','MIDSEASON_WINDOW_OPEN'].includes(cycle.phase))return {title:'Roster window is open',text:'Coaches are making trades, delistings and renewals. Close the window when everyone is done.',button:'Open roster cycle',action:'tab:windows'};
    if(['PRESEASON_DRAFT','ROOKIE_DRAFT','MIDSEASON_DRAFT'].includes(cycle.phase))return {title:`Run the ${cycle.phase==='ROOKIE_DRAFT'?'Rookie':cycle.phase==='MIDSEASON_DRAFT'?'Mid-Season':'Pre-Season'} Draft`,text:'Start the draft when coaches are ready. Each coach picks on their own device.',button:'Open the draft',action:'tab:draft'};
    if(!setup)return {title:`Set up the ${rosterCycleTargetSeason()} season`,text:'Choose the season length, load the AFL fixture and confirm the head-to-head draw.',button:'Open season setup',action:'tab:season'};
    const f=finalsConfig(setup),round=effectiveCurrentRound();
    if(roundFinalized(Number(f.grandFinalRound)))return {title:`Close the ${setup.season} season`,text:'The Grand Final is final. Closing the season records the premiership and opens next season’s setup.',button:'Close the season…',action:'close-season'};
    if(liveFeedCompleteForRound(round)&&!roundFinalized(round))return {tone:'green',title:`Finalise ${roundLabel(round)}`,text:'Every AFL game is final. Check the scores, then lock in the results.',button:`Finalise ${roundLabel(round)}…`,action:'finalise'};
    return {title:`${roundLabel(round)} in progress`,text:'Scores update automatically while games are played. You’ll be able to finalise once every game is final.',button:'Open round control',action:'tab:scores'};
  }
  function seasonChecklist(){
    const setup=getSeasonSetup(),cycle=rosterCycleState(),active=activeSeasonSetup(),regular=Number(setup?.pegsRegularRounds||20),midAfter=midSeasonDraftRound(setup?.midSeasonDraftAfterRound,regular),done=Number(active?.completedThroughRound||0),order=['PRESEASON_LIST_PENDING','PRESEASON_WINDOW_OPEN','PRESEASON_DRAFT','ROOKIE_DRAFT','ROSTERS_LOCKED'],pi=order.indexOf(cycle.phase);
    const pre=active||pi>=4||['MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN','MIDSEASON_DRAFT','POST_MIDSEASON_LOCKED','FINALS'].includes(cycle.phase);
    const midStarted=['MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN','MIDSEASON_DRAFT'].includes(cycle.phase),midDone=['POST_MIDSEASON_LOCKED','FINALS'].includes(cycle.phase)||done>midAfter;
    return [
      {label:'SuperCoach player list confirmed',done:pre||pi>=1,current:cycle.phase==='PRESEASON_LIST_PENDING'},
      {label:'Pre-season roster window',done:pre||pi>=2,current:cycle.phase==='PRESEASON_WINDOW_OPEN'},
      {label:'Pre-Season and Rookie drafts',done:pre||pi>=4,current:['PRESEASON_DRAFT','ROOKIE_DRAFT'].includes(cycle.phase)},
      {label:'Season activated',done:Boolean(active),current:!active&&pi>=4},
      {label:`Rounds 1–${midAfter}`,done:done>=midAfter,current:Boolean(active)&&done<midAfter},
      {label:'Mid-season list, window and draft',done:midDone,current:midStarted},
      {label:`Rounds ${midAfter+1}–${regular}`,done:done>=regular,current:midDone&&done<regular},
      {label:'Finals',done:done>=regular+3,current:done>=regular&&done<regular+3},
      {label:'Season closed',done:!active&&String(setup?.status||'').toUpperCase()==='COMPLETE'&&Number(setup?.season)>=Number(D.meta.season),current:false}
    ];
  }
  function todayPanelHtml(){
    const job=nextCommissionerJob(),h=healthCache,checks=healthChecks(h),hour=new Date().getHours(),greet=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
    const list=seasonChecklist();
    return `<div class="today-panel">
      <div class="today-greeting"><span class="eyebrow">Today</span><h3>${greet}</h3><p>${esc(rosterCycleTargetSeason())} season · ${esc(rosterCyclePhaseTitle(rosterCycleState().phase))}</p></div>
      <article class="next-job ${job.tone?'tone-'+job.tone:''}"><span class="eyebrow">Next job</span><h3>${esc(job.title)}</h3><p>${esc(job.text)}</p><button class="primary-button next-job-button" data-today-action="${esc(job.action)}">${esc(job.button)}</button></article>
      ${backendConfigured()&&!v15Ready()?`<div id="upgrade-panel" class="upgrade-panel">${upgradePanelHtml()}</div>`:''}
      <div class="today-grid">
        <section class="today-card"><div class="section-title"><div><span class="eyebrow">League health</span><h3>${!h?'Checking…':checks.every(c=>c.ok)?'All good':checks.some(c=>!c.ok&&!c.warn)?'Needs attention':'Mostly good'}</h3></div><button class="secondary-button compact-button" id="health-refresh">Check again</button></div>${h?healthListHtml(checks):'<div class="review-loading">Checking the league…</div>'}</section>
        <section class="today-card"><span class="eyebrow">Season checklist</span><ol class="season-checklist">${list.map(s=>`<li class="${s.done?'done':s.current?'current':''}"><span class="check-icon" aria-hidden="true">${s.done?'✓':s.current?'●':''}</span>${esc(s.label)}</li>`).join('')}</ol></section>
      </div>
      <div class="button-row today-quick"><button class="secondary-button" id="today-backup">Create a restore point</button><button class="secondary-button" id="today-sync-scores">Refresh live scores</button><button class="secondary-button" id="today-settings">My notifications</button></div>
    </div>`;
  }
  function bindTodayPanel(){
    const root=commissionerContent;
    root.querySelector('[data-today-action]')?.addEventListener('click',e=>{
      const a=e.currentTarget.dataset.todayAction;
      if(a.startsWith('tab:')){commissionerTab=a.slice(4);renderCommissionerControls();}
      else if(a==='upgrade')root.querySelector('#upgrade-panel')?.scrollIntoView({behavior:'smooth',block:'start'});
      else if(a==='finalise')void finaliseRoundFlow(effectiveCurrentRound());
      else if(a==='close-season')void closeSeasonFlow();
    });
    root.querySelector('#health-refresh')?.addEventListener('click',async e=>{e.currentTarget.disabled=true;await loadHealth(true).catch(err=>toast(serverError(err).message));renderCommissionerControls();});
    root.querySelector('#today-backup')?.addEventListener('click',async e=>{const btn=e.currentTarget;btn.disabled=true;try{const id=await createServerBackup('MANUAL',`Manual restore point · ${new Date().toLocaleDateString('en-AU')}`);toast(`Restore point #${id} saved.`);healthCache=null;await loadHealth(true);renderCommissionerControls();}catch(err){toast(serverError(err).message);btn.disabled=false;}});
    root.querySelector('#today-sync-scores')?.addEventListener('click',()=>void syncLiveProvider(true));
    root.querySelector('#today-settings')?.addEventListener('click',()=>void openAccountSettings('notifications'));
    if(root.querySelector('#upgrade-panel'))bindUpgradePanel();
    if(!healthCache||Date.now()-healthCache._at>60000)loadHealth().then(()=>{if(commissionerTab==='today'&&commissionerDialog?.open)renderCommissionerControls();}).catch(e=>console.warn(e));
  }

  // ---- Finalise a round: pre-flight, preview, one server step ----------------
  function roundResultFor(round,force=false){
    const feed=getLiveFeed(),expected=Number(feed.expectedGameCount||0),matched=Number(feed.matchedGameCount||feed.games?.length||0),completed=Number(feed.completedGameCount||0);
    const teamScores={},players={},missing=[],confirmedDnp=[];
    for(const t of D.teams){
      const c=calcTeamRound(round,t.key);teamScores[t.key]=c.actual;
      players[t.key]=c.players.map(p=>{
        if(p.availability==='MISSING')missing.push({team:t.key,player:p.player,club:p.club});
        if(selectionOverride(round,t.key,p.player)==='OUT')confirmedDnp.push(p.player);
        return {player:p.player,position:p.position,status:'Field',club:p.club,score:p.score,projected:p.liveValue,scoreSource:'Finalised live round',availability:p.availability==='MISSING'?'MISSING':'FT',gameStatus:'FT'};
      });
    }
    return {round:Number(round),teamScores,players,finalizedAt:new Date().toISOString(),topPlayers:topPlayersForRound(round),feedGames:{expected,matched,completed,forced:Boolean(force)},checks:{unresolved:missing.map(m=>m.player),missing,confirmedDnp}};
  }
  async function finaliseRoundFlow(round,force=false){
    const setup=activeSeasonSetup();if(!setup){toast('Activate a season setup first.');return false;}
    return reviewFlow({
      title:`Finalise ${roundLabel(round)}`,
      intro:'PEGS checks every rostered player has a score before the round is locked in.',
      checks:async()=>{
        await syncFromServer().catch(()=>{});
        const feed=getLiveFeed(),expected=Number(feed.expectedGameCount||0),matched=Number(feed.matchedGameCount||feed.games?.length||0),completed=Number(feed.completedGameCount||0),same=Number(feed.season)===currentSeason()&&Number(feed.round)===Number(round);
        const midAfter=midSeasonDraftRound(setup.midSeasonDraftAfterRound,setup.pegsRegularRounds),missing=missingScores(round);
        return [
          {ok:!(rosterCycleBlocksRound(setup)&&Number(round)>midAfter),label:'The round is open for scoring',detail:rosterCycleBlocksRound(setup)&&Number(round)>midAfter?'This round stays locked until the mid-season window and draft are complete.':''},
          {ok:!roundFinalized(round),label:'Not already finalised',detail:roundFinalized(round)?'This round is already final (perhaps on another device).':''},
          {ok:force||(same&&expected>0&&matched>=expected&&completed>=expected),blocking:!force,label:'Every AFL game is final',detail:same&&expected?`${completed} of ${expected} games final, ${matched} of ${expected} loaded.`:'Refresh live scores for this round first.'},
          {ok:!missing.length,label:'Every rostered player has a score',detail:missing.length?`No score found for ${missing.map(m=>`${m.player} (${team(m.team).owner})`).join(', ')}. Their club played. Fix each one on the Players page – link the name, or confirm they did not play.`:''}
        ];
      },
      preview:async()=>{
        const r=roundResultFor(round,force),fx=effectiveFixtures().filter(x=>Number(x.round)===Number(round));
        return `<table class="review-table"><thead><tr><th>Home</th><th class="num">Score</th><th class="num">Score</th><th>Away</th></tr></thead><tbody>${fx.map(x=>`<tr><td>${esc(team(x.home).name)}</td><td class="num"><strong>${r.teamScores[x.home]??0}</strong></td><td class="num"><strong>${r.teamScores[x.away]??0}</strong></td><td>${esc(team(x.away).name)}</td></tr>`).join('')}</tbody></table><p class="review-note">The best ${r.topPlayers} scores count for each team.${r.checks.confirmedDnp.length?` ${r.checks.confirmedDnp.length} player${r.checks.confirmedDnp.length===1?' is':'s are'} confirmed as not playing.`:''}</p>`;
      },
      confirmLabel:`Finalise ${roundLabel(round)}`,
      run:async()=>{const out=await officialChange({label:`${roundLabel(round)} finalised`,audit:'ROUND_FINALIZED'},()=>finalizeRound(round,force,{captured:true}));return {message:`${roundLabel(round)} is final.`,undo:out.undo};}
    });
  }
  async function closeSeasonFlow(){
    const setup=activeSeasonSetup();if(!setup){toast('There is no active season to close.');return false;}
    const f=finalsConfig(setup),gfRound=Number(f.grandFinalRound),bracket=calculatedFinalsBracket(setup),gf=bracket?.gf,result=gf?.home&&gf?.away?finalsResult(gfRound,gf.home,gf.away):null;
    return reviewFlow({
      title:`Close the ${setup.season} season`,
      checks:async()=>[
        {ok:Boolean(roundFinalized(gfRound)),label:'The Grand Final is finalised',detail:roundFinalized(gfRound)?'':`Finalise Round ${gfRound} first.`},
        {ok:Boolean(result?.winner),label:'The Grand Final has a winner',detail:result?.winner?'':'The Grand Final needs a confirmed winner.'}
      ],
      preview:async()=>`<p><strong>Premier:</strong> ${esc(team(result?.winner).name)} · <strong>Runner-up:</strong> ${esc(team(result?.loser).name)}</p><p>The ${setup.season} season is marked complete and kept in History. ${setup.season+1} setup opens, starting with the SuperCoach player list.</p>`,
      confirmLabel:'Close the season',
      run:async()=>{const out=await officialChange({label:`${setup.season} season closed`,audit:'SEASON_CLOSED',detail:{premier:result?.winner,runnerUp:result?.loser},backupLabel:`Before closing the ${setup.season} season`},()=>closeCurrentSeason({captured:true}));
        let avg='';try{const saved=await captureSeasonAverages(setup.season);localStorage.setItem(AVG_ATTEMPT_KEY,JSON.stringify({season:setup.season,at:Date.now(),ok:true}));avg=` ${setup.season} SuperCoach averages saved (${saved.playerCount} players) for next season's drafts.`;}
        catch(err){localStorage.setItem(AVG_ATTEMPT_KEY,JSON.stringify({season:setup.season,at:Date.now(),ok:false,error:String(err?.message||err)}));avg=` The ${setup.season} averages couldn't be saved yet (${String(err?.message||err).replace(/[.\s]+$/,'')}); PEGS will keep trying.`;}
        return {message:`The ${setup.season} season is closed.${avg}`,undo:out.undo};}
    });
  }
  // ---- Players page: one place to link names ----------------------------------
  let playersSearch='';
  function allRosteredKeys(){const s=new Set();for(const rows of Object.values(effectiveRosters()))for(const p of rows||[])for(const k of playerNameKeys(p.player,p.club))s.add(k);return s;}
  function unclaimedFeedNames(club){
    const feed=getLiveFeed(),code=normalizeAflCode(club),claimed=allRosteredKeys();
    return Object.values(feed.players||{}).filter(r=>r?.player&&normalizeAflCode(r.club)===code&&!claimed.has(nameKey(r.player))).map(r=>r.player).sort((a,b)=>a.localeCompare(b));
  }
  function registerSeedFromRosters(){
    const seen=new Map(),add=(name,club)=>{if(!name)return;const code=normalizeAflCode(club),k=`${nameKey(name)}|${code}`;if(!seen.has(k))seen.set(k,{name,club:code,aliases:[]});return seen.get(k);};
    for(const rows of Object.values(D.rosters||{}))for(const p of rows||[])add(p.player,p.club);
    for(const rows of Object.values(effectiveRosters()))for(const p of rows||[])add(p.player,p.club);
    for(const a of getCommissionerActions()){if(a.player)add(a.player,a.club);for(const m of a.moves||[])add(m.player,'');}
    // Spellings already confirmed against the SuperCoach list.
    const master=getPlayerMaster(),links=normalizedPlayerIdentity(master?.identity).links;
    for(const link of Object.values(links||{})){const name=link.rosterPlayer,sc=link.scName;if(!name||!sc||nameKey(name)===nameKey(sc))continue;const club=String(link.scKey||'').split('|')[1]||'';const rec=[...seen.values()].find(x=>nameKey(x.name)===nameKey(name))||add(name,club);rec.aliases.push({alias:sc,club:rec.club,source:'sc-list'});}
    for(const r of master?.name_check?.nickname_matches||[]){if(!r.player||!r.scName||nameKey(r.player)===nameKey(r.scName))continue;const rec=[...seen.values()].find(x=>nameKey(x.name)===nameKey(r.player))||add(r.player,r.club);rec.aliases.push({alias:r.scName,club:rec.club,source:'sc-list'});}
    // Known spelling differences in the league's own history.
    for(const [a,b] of KNOWN_HISTORY_ALIASES){const rec=[...seen.values()].find(x=>nameKey(x.name)===nameKey(a)||nameKey(x.name)===nameKey(b));if(rec)rec.aliases.push({alias:nameKey(rec.name)===nameKey(a)?b:a,club:'',source:'history'});}
    return [...seen.values()];
  }
  const KNOWN_HISTORY_ALIASES=[['Joseph Fonti','Joe Fonti'],['Lachlan Ash','Lachie Ash'],['Samuel Swadling','Sam Swadling'],['Joshua Kelly','Josh Kelly'],['Nicholas Martin','Nick Martin'],['Thomas Stewart','Tom Stewart']];
  async function seedRegister(){const list=registerSeedFromRosters();let players=0,aliases=0;for(let i=0;i<list.length;i+=150){const r=await commissionerRpc('pegs_register_seed',{p_players:list.slice(i,i+150)});players+=Number(r?.players||0);aliases+=Number(r?.aliases||0);}await pullRegister();return {players,aliases};}
  function playersPanelHtml(){
    const idx=registerIndex(),round=effectiveCurrentRound(),missing=missingScores(round),q=nameKey(playersSearch);
    const rostered=new Set();for(const rows of Object.values(effectiveRosters()))for(const p of rows||[])rostered.add(nameKey(p.player));
    const notInRegister=[...rostered].filter(k=>!idx.byAlias.has(`${k}|*`));
    const list=[...idx.byId.values()].filter(p=>!q||nameKey(p.name).includes(q)||p.aliases.some(a=>a.alias_key.includes(q))).sort((a,b)=>Number(rostered.has(nameKey(b.name)))-Number(rostered.has(nameKey(a.name)))||a.name.localeCompare(b.name)).slice(0,40);
    return `<div class="players-panel">
      <div class="admin-section-hero"><div><span class="eyebrow">Players</span><h3>Names and spellings</h3><p>Every player has one record and every spelling PEGS has seen for them – PEGS lists, the SuperCoach list, live scores and history. Scores, prices, photos and history all look players up here.</p></div><span class="badge ${missing.length?'amber':'green'}">${missing.length?`${missing.length} to fix`:'All matched'}</span></div>
      <section class="today-card"><span class="eyebrow">${esc(roundLabel(round))}</span><h3>${missing.length?'Players with no score':'Every rostered player has a score'}</h3>
        ${missing.length?`<p class="settings-help">Their club played but no score was found under their name. Choose their name in the score feed, or confirm they did not play.</p><ul class="fix-list">${missing.map((m,i)=>{const names=unclaimedFeedNames(m.club);return `<li class="fix-row"><div><strong>${esc(m.player)}</strong><small>${esc(team(m.team).owner)} · ${esc(clubCodeLabel(normalizeAflCode(m.club)))}</small></div><div class="fix-controls"><label class="visually-hidden" for="fix-name-${i}">Name in score feed for ${esc(m.player)}</label><select class="select" id="fix-name-${i}" data-fix-player="${esc(m.player)}" data-fix-club="${esc(m.club)}"><option value="">Name in the score feed…</option>${names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select><button class="primary-button compact-button" data-fix-link="${i}">Link</button><button class="secondary-button compact-button" data-fix-dnp="${i}" data-fix-team="${esc(m.team)}" data-fix-round="${round}">Did not play</button></div></li>`;}).join('')}</ul>`:''}
      </section>
      ${notInRegister.length?`<div class="notice amber" style="margin-top:12px"><strong>${notInRegister.length} rostered player${notInRegister.length===1?' is':'s are'} not in the register yet.</strong> <button class="secondary-button compact-button" id="register-seed">Add them now</button></div>`:''}
      <div class="field-group" style="margin-top:16px"><label for="players-search">Find a player</label><input class="search-input" id="players-search" type="search" value="${esc(playersSearch)}" placeholder="Type a name or spelling"></div>
      <ul class="register-list">${list.map(p=>`<li class="register-row"><div><strong>${esc(p.name)}</strong><small>${esc(clubCodeLabel(p.club))}${p.sc_name&&nameKey(p.sc_name)!==nameKey(p.name)?` · SuperCoach: ${esc(p.sc_name)}`:''}</small></div><div class="alias-chips">${p.aliases.filter(a=>a.alias_key!==nameKey(p.name)).map(a=>`<span class="alias-chip">${esc(a.alias)}<small>${esc(({'sc-list':'SuperCoach','score-feed':'scores','history':'history','commissioner':'you','nickname':'nickname'})[a.source]||a.source)}</small>${a.source!=='roster'?`<button type="button" aria-label="Remove spelling ${esc(a.alias)}" data-alias-remove="${esc(a.alias)}" data-alias-club="${esc(a.club)}">×</button>`:''}</span>`).join('')}<form class="alias-add" data-alias-add="${esc(p.id)}"><label class="visually-hidden" for="alias-${esc(p.id)}">Add a spelling for ${esc(p.name)}</label><input class="search-input" id="alias-${esc(p.id)}" placeholder="Add spelling"><button class="secondary-button compact-button">Add</button></form></div></li>`).join('')||'<li class="empty">No players match.</li>'}</ul>
    </div>`;
  }
  function bindPlayersPanel(){
    const root=commissionerContent;
    root.querySelector('#players-search')?.addEventListener('input',e=>{playersSearch=e.target.value;const pos=e.target.selectionStart;renderCommissionerControls();const el=document.getElementById('players-search');el?.focus();try{el?.setSelectionRange(pos,pos);}catch(_){}});
    root.querySelector('#register-seed')?.addEventListener('click',async e=>{e.currentTarget.disabled=true;try{const r=await seedRegister();toast(`${r.players} player${r.players===1?'':'s'} added to the register.`);}catch(err){toast(serverError(err).message);}renderCommissionerControls();});
    root.querySelectorAll('[data-fix-link]').forEach(btn=>btn.addEventListener('click',async()=>{
      const sel=root.querySelector(`#fix-name-${btn.dataset.fixLink}`),feedName=sel?.value,player=sel?.dataset.fixPlayer,club=normalizeAflCode(sel?.dataset.fixClub);
      if(!feedName){toast('Choose their name in the score feed first.');return;}
      btn.disabled=true;
      try{await commissionerRpc('pegs_register_link',{p_alias:feedName,p_club:club,p_player_id:registerPlayerFor(player,club)?.id||null,p_player_name:player,p_player_club:club,p_source:'score-feed'});await pullRegister();toast(`${player} is now matched to “${feedName}” in the scores.`);render();}
      catch(err){toast(serverError(err).message);}
      renderCommissionerControls();
    }));
    root.querySelectorAll('[data-fix-dnp]').forEach(btn=>btn.addEventListener('click',officialHandler(()=>({label:'Marked as did not play',audit:'SELECTION_CORRECTED'}),()=>{
      const sel=root.querySelector(`#fix-name-${btn.dataset.fixDnp}`),player=sel?.dataset.fixPlayer,round=Number(btn.dataset.fixRound),teamKey=btn.dataset.fixTeam;
      const all=getSelectionOverrides();all[overrideId(round,teamKey,player)]='OUT';saveSelectionOverrides(all);toast(`${player} confirmed as not playing in ${roundLabel(round)} (score 0).`);
    })));
    root.querySelectorAll('[data-alias-remove]').forEach(btn=>btn.addEventListener('click',async()=>{try{await commissionerRpc('pegs_register_unlink',{p_alias:btn.dataset.aliasRemove,p_club:btn.dataset.aliasClub||''});await pullRegister();toast('Spelling removed.');}catch(err){toast(serverError(err).message);}renderCommissionerControls();}));
    root.querySelectorAll('[data-alias-add]').forEach(form=>form.addEventListener('submit',async e=>{e.preventDefault();const input=form.querySelector('input'),alias=String(input?.value||'').trim();if(!alias)return;try{await commissionerRpc('pegs_register_link',{p_alias:alias,p_club:'',p_player_id:form.dataset.aliasAdd,p_source:'commissioner'});await pullRegister();toast(`Added “${alias}”.`);}catch(err){toast(serverError(err).message);}renderCommissionerControls();}));
  }

  // ---- Activity: who changed what, in plain words ----------------------------
  const ACTIVITY_GROUPS={
    requests:['PROPOSAL_APPROVED','PROPOSAL_REJECTED','LEAGUE_CHANGE','CHANGE_UNDONE'],
    moves:['LEGACY_TRANSACTION_REVERSED','PRESEASON_ROOKIES_AUTO_DELISTED','TRANSACTION_REVERSED','RETIRED_DELISTED'],
    draft:['DRAFT_PICK_CONFIRMED','DRAFT_PICK_PASSED','DRAFT_PICK_AUTO_PASSED','LATE_LIST_ADDITIONS','SEASON_AVERAGES_SAVED','DRAFT_PICK_PUSHED_BACK','DRAFT_POOL_BUILT','DRAFT_STARTED','DRAFT_ENDED'],
    rounds:['ROUND_FINALIZED','ROUND_REOPENED','ROUND_CORRECTED','SCORE_CORRECTED','SCORE_CORRECTION_REMOVED','SELECTION_CORRECTED'],
    season:['SEASON_CLOSED','SEASON_ACTIVATED','SEASON_SAVED','SEASON_DEACTIVATED','WINDOW_CLOSED','WINDOW_OPENED','PLAYER_MASTER_CONFIRMED','PLAYER_MASTER_SEASON_ATTESTED','FINALS_SEEDED','FIGUREHEAD_CHANGED'],
    backups:['BACKUP_CREATED','BACKUP_RESTORED','BACKUP_BASELINE_REPLACED'],
    players:['PLAYER_NAME_LINKED','PLAYER_NAME_UNLINKED'],
    system:['BASELINE_UPLOADED','V15_UPGRADE_COMPLETED','LEAGUE_FILE_UPLOADED','RELEASE_UPDATED','TEAM_ACCOUNTS_PROVISIONED','TEAM_PASSWORD_RESET']
  };
  const ACTIVITY_LABELS={requests:'Requests & approvals',moves:'List changes',draft:'Draft',rounds:'Rounds & scores',season:'Season & windows',backups:'Restore points',players:'Player names',system:'System'};
  let activityState={group:'',team:'',rows:[],done:false,loading:false,error:false};
  function describeActivity(a){
    const d=a.detail||{},who=a.role==='team'&&a.team?team(a.team).owner:'Commissioner',t=x=>x?team(x).owner:'';
    switch(a.action){
      case 'PROPOSAL_APPROVED':case 'LEAGUE_CHANGE':return `${who} approved: ${d.label||((d.actions||[]).map(x=>x.detail).filter(Boolean).join('; '))||'a league change'}`;
      case 'PROPOSAL_REJECTED':return `${who} declined ${t(d.proposer)}’s ${String(d.type||'request').toLowerCase()} request${d.note?` (“${d.note}”)`:''}`;
      case 'CHANGE_UNDONE':return `${who} undid: ${d.action?.detail||d.label||'a change'}${d.reason&&d.reason!=='Undo'?` – ${d.reason}`:''}`;
      case 'DRAFT_PICK_CONFIRMED':return `${t(a.team)||who} drafted ${d.player} with pick ${d.pick} (${d.phase})`;
      case 'DRAFT_PICK_PASSED':return `${t(a.team)||who} passed pick ${d.pick} (${d.phase})`;
      case 'DRAFT_PICK_AUTO_PASSED':return `Pick ${d.pick} passed automatically for ${t(a.team)||t(d.team)||'a team'} (no legal pick, ${d.phase})`;
      case 'SEASON_AVERAGES_SAVED':return `${who} saved the ${d.season} SuperCoach averages (${d.playerCount} players)`;
      case 'LATE_LIST_ADDITIONS':return `${who} added ${(d.added||[]).length} late AFL list addition${(d.added||[]).length===1?'':'s'}`;
      case 'DRAFT_PICK_PUSHED_BACK':return `${who} pushed ${t(d.lateTeam)}’s overdue pick ${d.pick} back`;
      case 'ROUND_FINALIZED':return `${who} finalised Round ${String(a.entityId||'').split(':')[1]||''}${d.forced?' (with the game check overridden)':''}`;
      case 'ROUND_REOPENED':return `${who} reopened Round ${String(a.entityId||'').split(':')[1]||''}${d.reason?` – ${d.reason}`:''}`;
      case 'ROUND_CORRECTED':return `${who} corrected scores in Round ${String(a.entityId||'').split(':')[1]||''}`;
      case 'SCORE_CORRECTED':return `${who} changed ${d.player}’s score to ${d.to} (Round ${d.round})`;
      case 'BACKUP_CREATED':return `Restore point saved: ${d.label||d.reason||''}`;
      case 'BACKUP_RESTORED':return `${who} restored the league to restore point #${a.entityId}`;
      case 'PLAYER_NAME_LINKED':return `${who} linked the spelling “${d.alias}”${d.source?` (${d.source})`:''}`;
      case 'PLAYER_NAME_UNLINKED':return `${who} removed the spelling “${d.alias}”`;
      case 'SEASON_CLOSED':return `${who} closed the season – premier ${t(d.premier)}`;
      case 'LEGACY_TRANSACTION_REVERSED':return `${who} reversed a workbook move: ${d.record?.detail||a.entityId}`;
      case 'V15_UPGRADE_COMPLETED':return 'PEGS v15 was switched on';
      case 'PROPOSAL_CREATED':return a.role==='team'?`${t(a.team)} lodged a ${String(d.type||'').toLowerCase().replace(/_/g,' ')} request${d.counterparty?` with ${t(d.counterparty)}`:''}`:`A ${String(d.type||'').toLowerCase().replace(/_/g,' ')} request was restored from a backup`;
      case 'PROPOSAL_STATUS_CHANGED':return `${t(a.team)||'A'} ${String(d.type||'').toLowerCase().replace(/_/g,' ')} request is now ${String(d.status||d.to||'').toLowerCase().replace(/_/g,' ')}`;
      case 'TRANSACTION_REVERSED':return `${who} reversed: ${d.detail||d.label||'a change'}`;
      case 'PRESEASON_ROOKIES_AUTO_DELISTED':return `Rookies not elevated were delisted automatically (${d.playerCount||''})`;
      case 'DRAFT_POOL_BUILT':return `${who} froze the ${d.phase||''} draft pool (${d.playerCount||'?'} players)`;
      case 'DRAFT_STARTED':return `${who} started the ${d.type||''} draft`;
      case 'PLAYER_MASTER_CONFIRMED':return `${who} confirmed the ${d.phase||''} SuperCoach player list`;
      case 'LEAGUE_FILE_UPLOADED':return `League file “${a.entityId}” saved to private storage`;
      case 'BASELINE_UPLOADED':return `League baseline uploaded (${a.entityId})`;
      default:return d.label?`${who}: ${d.label}`:`${who}: ${String(a.action||'').toLowerCase().replace(/_/g,' ')}`;
    }
  }
  async function loadActivity(reset=false){
    if(activityState.loading)return;activityState.loading=true;
    try{
      const before=reset?null:(activityState.rows.at(-1)?.id??null);
      const rows=await commissionerRpc('pegs_activity',{p_before:before,p_limit:50,p_kinds:activityState.group?ACTIVITY_GROUPS[activityState.group]:null,p_team:activityState.team||null});
      activityState.rows=reset?(rows||[]):[...activityState.rows,...(rows||[])];activityState.done=(rows||[]).length<50;activityState.error=false;
    }catch(e){activityState.error=true;toast(serverError(e).message);}
    finally{activityState.loading=false;}
  }
  function activityPanelHtml(){
    return `<div class="activity-panel"><div class="admin-section-hero"><div><span class="eyebrow">Activity</span><h3>Who changed what</h3><p>Every official change, newest first. Use the filters to find something specific.</p></div></div>
      <div class="form-grid activity-filters"><div class="field-group"><label for="activity-group">Show</label><select class="select" id="activity-group"><option value="">Everything</option>${Object.entries(ACTIVITY_LABELS).map(([k,v])=>`<option value="${k}" ${activityState.group===k?'selected':''}>${esc(v)}</option>`).join('')}</select></div><div class="field-group"><label for="activity-team">Team</label><select class="select" id="activity-team"><option value="">All teams</option>${D.teams.map(t=>`<option value="${t.key}" ${activityState.team===t.key?'selected':''}>${esc(t.owner)} · ${esc(t.name)}</option>`).join('')}</select></div></div>
      <ul class="activity-list">${activityState.rows.map(a=>`<li><time datetime="${esc(a.at)}" title="${esc(fmtDate(a.at))}">${esc(relTime(a.at))}</time><span>${esc(describeActivity(a))}</span></li>`).join('')||`<li class="empty">${activityState.loading?'Loading…':'Nothing found.'}</li>`}</ul>
      ${activityState.error?'<div class="button-row"><button class="secondary-button" id="activity-retry">Try again</button></div>':''}${activityState.rows.length&&!activityState.done?'<div class="button-row"><button class="secondary-button" id="activity-more">Show older</button></div>':''}</div>`;
  }
  function bindActivityPanel(){
    const root=commissionerContent,reload=async()=>{activityState={...activityState,rows:[],done:false,error:false,loading:true};renderCommissionerControls();activityState.loading=false;await loadActivity(true);if(commissionerTab==='activity')renderCommissionerControls();};
    root.querySelector('#activity-group')?.addEventListener('change',e=>{activityState.group=e.target.value;void reload();});
    root.querySelector('#activity-team')?.addEventListener('change',e=>{activityState.team=e.target.value;void reload();});
    root.querySelector('#activity-more')?.addEventListener('click',async()=>{await loadActivity(false);renderCommissionerControls();});
    root.querySelector('#activity-retry')?.addEventListener('click',()=>void reload());
    if(!activityState.rows.length&&!activityState.loading&&!activityState.done&&!activityState.error)void reload();
  }

  // ---- League files in private storage ----------------------------------------
  async function sha256Hex(text){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('');}
  async function gzipText(text){if(typeof CompressionStream!=='function')throw new Error('This browser can’t compress files. Use a current Chrome, Edge, Safari or Firefox for the upgrade.');const stream=new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));return new Uint8Array(await new Response(stream).arrayBuffer());}
  async function uploadLeagueFile(name,data,known){
    const json=JSON.stringify(data),sha=await sha256Hex(json);
    if(known?.[name]?.sha256===sha)return {name,skipped:true};
    const gz=await gzipText(json),path=`league/${name}-${sha.slice(0,16)}.json.gz`,token=await commissionerAccessToken();
    const res=await fetch(`${CONFIG.supabaseUrl.replace(/\/$/,'')}/storage/v1/object/pegs-private/${path}`,{method:'POST',headers:{apikey:CONFIG.supabaseAnonKey,Authorization:'Bearer '+token,'Content-Type':'application/gzip','x-upsert':'true','cache-control':'31536000'},body:gz});
    if(!res.ok)throw new Error(`Upload of ${name} failed: ${backendErrorText(await res.text(),res.status)}`);
    await commissionerRpc('pegs_register_league_file',{p_name:name,p_path:path,p_sha256:sha,p_bytes:gz.length,p_raw_bytes:json.length,p_encoding:'gzip'});
    return {name,bytes:gz.length,raw:json.length};
  }
  function leagueCoreData(){const {roundScores,...core}=D;return {...core,roundScores:{}};}

  // ---- One-time v15 upgrade wizard ------------------------------------------
  let upgradeLog=[];let upgradeRunning=false;
  function v14OrderRosters(){const out={};for(const [k,rows] of Object.entries(D.rosters))out[k]=rows.map(x=>({...x}));const reversed=getTransactionReversals();Object.keys(reversed).filter(k=>LEGACY_TRANSACTION_META[k]).map(k=>LEGACY_TRANSACTION_META[k]).sort((a,b)=>String(b.timestamp||'').localeCompare(String(a.timestamp||''))).forEach(meta=>applyLegacyTransactionInverse(out,meta));for(const a of getCommissionerActions().filter(x=>x.status==='CONFIRMED'))applyRosterAction(out,JSON.parse(JSON.stringify(a)));return out;}
  function orderDifferences(){
    const a=v14OrderRosters(),b=effectiveRosters(),out=[];
    for(const t of D.teams){const ka=new Set((a[t.key]||[]).map(p=>p.player)),kb=new Set((b[t.key]||[]).map(p=>p.player));const gained=[...kb].filter(x=>!ka.has(x)),lost=[...ka].filter(x=>!kb.has(x));if(gained.length||lost.length)out.push({team:t.key,gained,lost});}
    return out;
  }
  function upgradePanelHtml(){
    const st=v15StatusCache,diffs=orderDifferences();
    return `<article class="today-card upgrade-card"><span class="eyebrow">One-time upgrade</span><h3>Switch on PEGS v15</h3>
      <p>This copies the 2026 league baseline and history to the server so it can check every change itself, sets up the player register, and moves league data into private storage so it can only be read after logging in. It takes about a minute. Nothing changes for coaches until it finishes.</p>
      ${st?`<p class="settings-help">${st.history} history records and ${st.results} finalised rounds are already on the server.</p>`:''}
      ${diffs.length?`<div class="notice amber"><strong>PEGS v14 applied some changes in the wrong order.</strong> v15 replays every change in the order it happened, which corrects these lists:<ul>${diffs.map(d=>`<li>${esc(team(d.team).owner)}: ${d.gained.length?`gains ${esc(d.gained.join(', '))}`:''}${d.gained.length&&d.lost.length?'; ':''}${d.lost.length?`loses ${esc(d.lost.join(', '))}`:''}</li>`).join('')}</ul><label class="check-row"><input type="checkbox" id="upgrade-ack-order"><span>I’ve checked these against the agreed trades and they are correct.</span></label></div>`:''}
      <ol class="upgrade-log">${upgradeLog.map(l=>`<li class="${l.ok===false?'bad':l.ok?'ok':''}">${esc(l.text)}</li>`).join('')}</ol>
      <div class="button-row"><button class="primary-button" id="upgrade-run" ${upgradeRunning?'disabled':''}>${upgradeRunning?'Working…':upgradeLog.some(l=>l.ok===false)?'Try again':'Run the upgrade'}</button></div></article>`;
  }
  function bindUpgradePanel(){
    const btn=commissionerContent.querySelector('#upgrade-run');
    btn?.addEventListener('click',()=>{if(orderDifferences().length&&!commissionerContent.querySelector('#upgrade-ack-order')?.checked){toast('Please confirm the corrected lists first.');return;}void runUpgrade();});
    if(!v15StatusCache)commissionerRpc('pegs_v15_status',{}).then(s=>{v15StatusCache=s;if(commissionerTab==='today'&&!upgradeRunning)renderCommissionerControls();}).catch(e=>{upgradeLog=[{ok:false,text:/function|does not exist|404/i.test(String(e.message))?'The v15 database upgrade (V15_0_UPGRADE.sql) has not been run in Supabase yet.':serverError(e).message}];});
  }
  async function runUpgrade(){
    if(upgradeRunning)return;upgradeRunning=true;upgradeLog=[];
    const step=async(text,fn)=>{const row={text:`${text}…`};upgradeLog.push(row);renderCommissionerControls();try{const out=await fn();row.ok=true;row.text=typeof out==='string'?out:text;return out;}catch(e){row.ok=false;row.text=`${text}: ${serverError(e).message}`;throw e;}finally{renderCommissionerControls();}};
    try{
      const st=await step('Checking the database',async()=>{const s=await commissionerRpc('pegs_v15_status',{});v15StatusCache=s;return `Database ready (${s.history} history records, ${s.results} finalised rounds)`;});
      await step('Saving league files to private storage',async()=>{
        const known=v15StatusCache?.files||{},out=[];
        out.push(await uploadLeagueFile('league-core',leagueCoreData(),known));
        out.push(await uploadLeagueFile('league-scores',{roundScores:D.roundScores||{}},known));
        try{const legacy=await ensureLegacyArchiveLoaded();if(legacy)out.push(await uploadLeagueFile('league-history',legacy,known));}catch(e){console.warn('History archive not uploaded',e);}
        return `League files saved privately (${out.length})`;
      });
      await step('Uploading the 2026 baseline',async()=>{for(const [key,data] of [['teams',D.teams],['rules',D.rules],['settings',D.settings||{}],['meta',D.meta],['legacy_transaction_meta',LEGACY_TRANSACTION_META],['rosters',D.rosters]])await commissionerRpc('pegs_set_baseline',{p_key:key,p_data:data});return 'Baseline uploaded';});
      await step('Building the player register',async()=>{const r=await seedRegister();return `Player register ready (${r.players} new players, ${r.aliases} spellings)`;});
      await step('Recording draft picks',async()=>{const picks=[...draftPickLedger('Pre-Season'),...draftPickLedger('Mid-Season'),...draftPickLedger('Rookie Draft')].map(p=>({id:p.id,type:p.type,season:p.season,pick:p.pick,round:p.round,originalOwner:p.originalOwner}));const r=await commissionerRpc('pegs_set_pick_base',{p_picks:picks});return `Draft picks recorded (${Number(r?.added||0)} new)`;});
      await step('Checking the server agrees with every list',async()=>{await commissionerRpc('pegs_v15_complete_upgrade',{p_website_rosters:effectiveRosters(),p_report:{client:APP_VERSION,orderCorrections:orderDifferences()}});return 'Every list matches – v15 is on';});
      releaseInfo.v15Status='COMPLETE';
      await syncFromServer({force:true});
      toast('PEGS v15 is switched on.');
    }catch(e){console.warn('Upgrade stopped',e);}
    finally{upgradeRunning=false;healthCache=null;renderCommissionerControls();}
  }

  // ---- Publishing corrected league files (history, honours, team names) -------
  // After the upgrade the workbook data lives privately in Supabase. To publish a
  // corrected workbook, the Commissioner opens PEGS on their own computer with
  // ?data=local (START_LOCAL), checks it, and publishes from Backups. Starting
  // lists, rules and old workbook transactions can't change this way: the
  // server's roster checks are built on them.
  let leagueFilesCache=null;
  const LEAGUE_FILE_LABELS={'league-core':'Teams, starting lists, fixtures and honours','league-scores':'Round scores','league-history':'History archive (past seasons)'};
  function usingLocalLeagueFile(){return window.PEGS_BOOT?.source==='local-file';}
  function fileSize(n){n=Number(n||0);return n>=1048576?`${(n/1048576).toFixed(1)} MB`:n>=1024?`${Math.round(n/1024)} KB`:`${n} bytes`;}
  function canonJson(x){const sort=v=>Array.isArray(v)?v.map(sort):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sort(v[k])])):v;return JSON.stringify(sort(x));}
  async function loadLeagueFiles(){
    try{leagueFilesCache=await backendFetch('/rest/v1/pegs_league_files?select=name,path,sha256,bytes,raw_bytes,encoding,updated_at&order=name',{},true,'commissioner')||[];}
    catch(_){leagueFilesCache=leagueFilesCache||[];}
    return leagueFilesCache;
  }
  function leagueFilesCardHtml(){
    if(!backendConfigured()||!v15Ready())return '';
    const files=leagueFilesCache;
    const list=!files?'<div class="empty">Loading…</div>':files.length?`<ul class="league-file-list">${files.map(f=>`<li><strong>${esc(LEAGUE_FILE_LABELS[f.name]||f.name)}</strong><small>${esc(fileSize(f.raw_bytes))} · updated ${esc(fmtDate(f.updated_at))}</small></li>`).join('')}</ul>`:'<div class="empty">No league files yet.</div>';
    return `<article class="card card-pad league-files-card" style="margin-top:18px"><span class="eyebrow">League files</span><h3>History, honours and team names</h3>
      <p>Everything that comes from your workbook. Only signed-in coaches and you can read it.</p>${list}
      ${usingLocalLeagueFile()?`<div class="notice amber" style="margin-top:12px"><strong>This screen is showing league-data.js from this computer.</strong> Check it looks right, then publish it so every coach gets it.</div><div class="button-row"><button class="primary-button" id="publish-league-files">Publish these league files…</button><a class="secondary-button" href="${esc(location.pathname)}">Back to the published files</a></div>`
      :`<details class="admin-details" style="margin-top:12px"><summary>How to publish a corrected workbook</summary><ol class="league-file-steps"><li>Update the workbook and run <code>extract_workbook.py</code> as before.</li><li>Start <code>START_LOCAL.bat</code> and open <code>http://localhost:8000/?data=local</code>.</li><li>Sign in as Commissioner, open Backups and choose “Publish these league files”.</li></ol><p class="settings-help">PEGS first checks that the 2026 starting lists, rules and old workbook trades are unchanged – roster changes are made with official actions instead.</p></details>`}
    </article>`;
  }
  function bindLeagueFilesCard(){
    if(!leagueFilesCache)void loadLeagueFiles().then(()=>{if(commissionerTab==='backups')renderCommissionerControls();});
    commissionerContent.querySelector('#publish-league-files')?.addEventListener('click',()=>void publishLeagueFiles());
  }
  async function publishLeagueFiles(){
    let server={},published=null,before=[];
    const sig=rows=>JSON.stringify([...(rows||[])].map(p=>[nameKey(p.player),String(p.contract||''),Number(p.salary||0),String(p.position||'').toUpperCase(),String(p.status||''),Number(p.contractEnd||0)]).sort());
    const payloads=async()=>{const out=[['league-core',leagueCoreData()],['league-scores',{roundScores:D.roundScores||{}}]];const legacy=await ensureLegacyArchiveLoaded().catch(()=>null);if(legacy)out.push(['league-history',legacy]);return out;};
    return reviewFlow({
      title:'Publish league files',
      intro:'PEGS checks the league-data.js on this computer against the server, shows what changes, then uploads it privately.',
      checks:async()=>{
        before=(await loadLeagueFiles()).map(f=>({...f}));
        const rows=await backendFetch('/rest/v1/pegs_baseline?select=key,data&key=in.(rosters,rules,teams,legacy_transaction_meta)',{},true,'commissioner')||[];
        server=Object.fromEntries(rows.map(r=>[r.key,r.data]));
        const here=Object.keys(D.rosters||{}).sort(),there=Object.keys(server.rosters||{}).sort(),teamKeys=(D.teams||[]).map(t=>t.key).sort(),serverTeamKeys=(server.teams||[]).map(t=>t.key).sort();
        const differ=server.rosters?here.filter(k=>sig(D.rosters[k])!==sig(server.rosters[k])):[];
        return [
          {ok:usingLocalLeagueFile(),label:'Using league-data.js from this computer',detail:usingLocalLeagueFile()?'':'Open PEGS on your own computer with ?data=local first.'},
          {ok:Boolean(server.rosters&&server.teams),label:'The server’s starting point was found',detail:server.rosters?'':'Finish the v15 upgrade first.'},
          {ok:JSON.stringify(teamKeys)===JSON.stringify(serverTeamKeys)&&JSON.stringify(here)===JSON.stringify(there),label:'Same teams as the server'},
          {ok:Boolean(server.rosters)&&!differ.length,label:'2026 starting lists unchanged',detail:differ.length?`Different for ${differ.map(k=>team(k).owner).join(', ')}. Starting lists can’t change this way – use trades, corrections and other official actions.`:''},
          {ok:!server.rules||canonJson(D.rules)===canonJson(server.rules),label:'Rules unchanged',detail:!server.rules||canonJson(D.rules)===canonJson(server.rules)?'':'The caps or limits in this file differ from the ones the server checks against.'},
          {ok:!server.legacy_transaction_meta||canonJson(LEGACY_TRANSACTION_META)===canonJson(server.legacy_transaction_meta),label:'Workbook trades unchanged',detail:!server.legacy_transaction_meta||canonJson(LEGACY_TRANSACTION_META)===canonJson(server.legacy_transaction_meta)?'':'The old transactions in this file differ from the ones the server replays.'}
        ];
      },
      preview:async()=>{
        published=await window.PEGS_BOOT?.readPrivateFile?.('league-core').catch(()=>null);
        const known=Object.fromEntries(before.map(f=>[f.name,f])),lines=[];
        for(const [name,data] of await payloads()){const sha=await sha256Hex(JSON.stringify(data));lines.push(`<li>${esc(LEAGUE_FILE_LABELS[name]||name)}: <strong>${known[name]?.sha256===sha?'unchanged':known[name]?'will be replaced':'will be added'}</strong></li>`);}
        const changes=[];
        if(published){
          const old=Object.fromEntries((published.teams||[]).map(t=>[t.key,t]));
          for(const t of D.teams||[]){const o=old[t.key];if(o&&(o.name!==t.name||o.owner!==t.owner))changes.push(`Team ${esc(o.name)} (${esc(o.owner)}) → ${esc(t.name)} (${esc(t.owner)})`);}
          const oh=Object.fromEntries((published.honours||[]).map(h=>[h.year,h])),nh=Object.fromEntries((D.honours||[]).map(h=>[h.year,h]));
          for(const y of [...new Set([...Object.keys(oh),...Object.keys(nh)])].sort()){const a=oh[y]||{},b=nh[y]||{};for(const k of [...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>k!=='year')){if(JSON.stringify(a[k]??'')!==JSON.stringify(b[k]??''))changes.push(`Honours ${esc(y)} ${esc(k)}: ${esc(a[k]??'—')} → ${esc(b[k]??'—')}`);}}
        }
        return `<ul class="diff-list">${lines.join('')}</ul>${changes.length?`<h4 class="review-sub">Changes you’ll see</h4><ul class="diff-list">${changes.slice(0,40).map(c=>`<li>${c}</li>`).join('')}${changes.length>40?`<li>…and ${changes.length-40} more</li>`:''}</ul>`:published?'<p class="settings-help">No team-name or honours changes. Other parts of the files (history, scores) may still differ.</p>':''}`;
      },
      confirmLabel:'Publish',
      confirmNote:'The files that are live now are kept, so you can undo straight afterwards. Coaches get the new files the next time they open PEGS.',
      run:async()=>{
        const known=Object.fromEntries(before.map(f=>[f.name,f])),out=[];
        for(const [name,data] of await payloads())out.push(await uploadLeagueFile(name,data,known));
        const oldTeams=server.teams;
        if(server.teams&&canonJson(D.teams.map(t=>({key:t.key,name:t.name,owner:t.owner})))!==canonJson(server.teams.map(t=>({key:t.key,name:t.name,owner:t.owner}))))await commissionerRpc('pegs_set_baseline',{p_key:'teams',p_data:D.teams,p_replace:true});
        await loadLeagueFiles();
        const changed=out.filter(x=>!x.skipped).length;
        return {message:changed?`Published (${changed} file${changed===1?'':'s'} updated).`:'Nothing to publish – the files are already live.',undo:changed?{run:async()=>{
          for(const f of before)await commissionerRpc('pegs_register_league_file',{p_name:f.name,p_path:f.path,p_sha256:f.sha256,p_bytes:f.bytes,p_raw_bytes:f.raw_bytes,p_encoding:f.encoding});
          if(oldTeams)await commissionerRpc('pegs_set_baseline',{p_key:'teams',p_data:oldTeams,p_replace:true});
          await loadLeagueFiles();
        }}:null};
      }
    });
  }

  // ---- Season lifecycle (Control Centre sidebar) -------------------------------
  // Where each step of the season stands: 'done', 'now' or 'next'.
  function seasonStepStates(){
    const setup=getSeasonSetup(),active=activeSeasonSetup(),cycle=rosterCycleState(),ph=String(cycle.phase||''),target=Number(rosterCycleTargetSeason());
    const out={season:'next',windows:'next',draft:'next',scores:'next',finals:'next',close:'next'};
    const closed=!active&&String(setup?.status||'').toUpperCase()==='COMPLETE'&&Number(setup?.season)===target;
    if(closed){for(const k of Object.keys(out))out[k]='done';return out;}
    if(active){
      const regular=Number(active.pegsRegularRounds||20),doneR=Number(active.completedThroughRound||0),f=finalsConfig(active),gfDone=Boolean(roundFinalized(f.grandFinalRound))&&doneR>=Number(f.grandFinalRound);
      const midWin=['MIDSEASON_LIST_PENDING','MIDSEASON_WINDOW_OPEN'].includes(ph)&&Number(cycle.season)===Number(active.season),midDraft=ph==='MIDSEASON_DRAFT'&&Number(cycle.season)===Number(active.season);
      out.season='done';out.windows=midWin?'now':'done';out.draft=midDraft?'now':'done';
      if(gfDone){out.scores='done';out.finals='done';out.close='now';}
      else if(doneR>=regular){out.scores='done';out.finals='now';}
      else if(!midWin&&!midDraft)out.scores='now';
      return out;
    }
    const pi=['PRESEASON_LIST_PENDING','PRESEASON_WINDOW_OPEN','PRESEASON_DRAFT','ROOKIE_DRAFT','ROSTERS_LOCKED'].indexOf(ph);
    const saved=setup&&Number(setup.season)===target;
    if(pi===0||pi===1){out.windows='now';if(saved)out.season='done';}
    else if(pi===2||pi===3){out.windows='done';out.draft='now';if(saved)out.season='done';}
    else if(pi===4){out.windows='done';out.draft='done';out.season='now';}
    else out.season='now';
    return out;
  }
  function seasonClosePanelHtml(){
    const st=seasonStepStates(),active=activeSeasonSetup(),setup=getSeasonSetup(),season=active?Number(active.season):Number(rosterCycleTargetSeason());
    if(st.close==='done'){
      const y=Number(setup?.season||season);
      return `<div class="admin-section-hero"><div><span class="eyebrow">Season close</span><h3>${y} season closed</h3><p>Round scores, finals and the premiership are kept in history.</p></div><span class="badge green">CLOSED</span></div>
        <div class="season-close-card complete"><div class="season-close-icon">✓</div><div><span class="eyebrow">Next</span><h3>Set up ${y+1}</h3><p>Fixture, rounds and start date for next season.</p></div><button class="primary-button" id="cc-close-next">Go to Season setup</button></div>`;
    }
    if(st.close==='now'){
      return `<div class="admin-section-hero"><div><span class="eyebrow">Season close</span><h3>Close the ${season} season</h3><p>The Grand Final is finalised. Closing the season records the premiership, keeps the final ladder and finals in history, and opens next season’s setup. You’ll see the checks and a preview before anything changes.</p></div><span class="badge amber">READY</span></div>
        <div class="season-close-card"><div class="season-close-icon">🏆</div><div><span class="eyebrow">Final step of the season</span><h3>Close ${season}</h3><p>A restore point is saved first, and you can undo straight afterwards.</p></div><button class="primary-button" id="cc-close-run">Close the ${season} season…</button></div>`;
    }
    const f=active?finalsConfig(active):null,doneR=Number(active?.completedThroughRound||0);
    return `<div class="admin-section-hero"><div><span class="eyebrow">Season close</span><h3>Not yet</h3><p>${active?`Closing the ${season} season becomes available once the Grand Final has been finalised.`:`The ${season} season hasn’t started yet. Closing it is the last step, after the Grand Final.`}</p></div><span class="badge neutral">LATER</span></div>
      ${active?`<div class="admin-kpi-strip"><div><span>Season</span><strong>${season}</strong></div><div><span>Rounds finalised</span><strong>${doneR}</strong></div><div><span>Grand Final</span><strong>R${esc(f?.grandFinalRound||'—')}</strong></div><div><span>Still to go</span><strong>${Math.max(0,Number(f?.grandFinalRound||0)-doneR)} round${Math.max(0,Number(f?.grandFinalRound||0)-doneR)===1?'':'s'}</strong></div></div>`:''}
      <div class="button-row" style="margin-top:16px"><button class="secondary-button" id="cc-close-rounds">${active?'Go to Rounds & scores':'Go to Season setup'}</button></div>`;
  }
  function bindSeasonClosePanel(){
    const go=tab=>{commissionerTab=tab;renderCommissionerControls();};
    commissionerContent.querySelector('#cc-close-next')?.addEventListener('click',()=>go('season'));
    commissionerContent.querySelector('#cc-close-rounds')?.addEventListener('click',()=>go(activeSeasonSetup()?'scores':'season'));
    commissionerContent.querySelector('#cc-close-run')?.addEventListener('click',()=>void closeCurrentSeason());
  }

  document.addEventListener('load',e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.playerPortrait)return;loadedPlayerPortraits.add(img.dataset.playerPortrait);failedPlayerPortraits.delete(img.dataset.playerPortrait);img.parentElement?.classList.add('photo-ready');},true);
  document.addEventListener('error',e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.playerPortrait)return;failedPlayerPortraits.add(img.dataset.playerPortrait);loadedPlayerPortraits.delete(img.dataset.playerPortrait);img.remove();},true);

  document.addEventListener('click', e => {
    const routeBtn=e.target.closest('[data-route]');
    if(routeBtn){routeTo(routeBtn.dataset.route);return;}
    if(e.target.closest('#submit-draft-proposal')){void handleDraftProposalSubmission();return;}
    if(e.target.closest('#pass-draft-pick')){void handleDraftPass(e.target.closest('#pass-draft-pick'));return;}
    const posChip=e.target.closest('[data-draft-pos]');
    if(posChip){
      const v=posChip.dataset.draftPos;
      if(!v)draftPosFilter.clear();else if(draftPosFilter.has(v))draftPosFilter.delete(v);else draftPosFilter.add(v);
      document.querySelectorAll('[data-draft-pos]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.draftPos?draftPosFilter.has(b.dataset.draftPos):!draftPosFilter.size)));
      const results=document.getElementById('draft-search-results');if(results)results.innerHTML=draftPoolListHtml();
      return;
    }
    const action=e.target.closest('[data-action]'); if(!action)return;
    const type=action.dataset.action;
    if(type==='open-team'){selectedRosterFilter='ALL';teamRosterViewMode='CURRENT';plannerPreviewTradeIds.clear();routeTo('team/'+action.dataset.team);}
    if(type==='open-player-profile'){showPlayerProfile(action.dataset.team,action.dataset.player);}
    if(type==='roster-filter'){selectedRosterFilter=action.dataset.filter;render();}
    if(type==='roster-planner-view'){const view=String(action.dataset.view||'CURRENT').toUpperCase();teamRosterViewMode=['PLANNER','PROJECTED'].includes(view)?'PLANNER':'CURRENT';selectedRosterFilter='ALL';render();}
    if(type==='planner-trade-toggle'){const id=String(action.dataset.proposalId||'');if(plannerPreviewTradeIds.has(id))plannerPreviewTradeIds.delete(id);else plannerPreviewTradeIds.add(id);teamRosterViewMode='PLANNER';render();}
    if(type==='open-matchup'||type==='select-matchup'){routeTo(`matchups/${action.dataset.round}/${action.dataset.home}/${action.dataset.away}`);}
    if(type==='select-draft-player'){draftSelection=action.dataset.player;renderDraft();refreshDraftCheck();}
    if(type==='tx-filter'){const value=action.dataset.type,params=new URLSearchParams(location.hash.split('?')[1]||'');if(value==='All')params.delete('type');else params.set('type',value);if(teamLoggedIn()&&transactionScope==='all')params.set('scope','all');else params.delete('scope');location.hash='transactions'+(params.toString()?'?'+params.toString():'');render();}
    if(type==='tx-scope'){transactionScope=action.dataset.scope==='all'?'all':'mine';const params=new URLSearchParams(location.hash.split('?')[1]||'');if(transactionScope==='all')params.set('scope','all');else params.delete('scope');location.hash='transactions'+(params.toString()?'?'+params.toString():'');render();}
  });

  document.addEventListener('change', e => {
    if(protectedInteractionTarget(e.target))markInteractionDraft();
    if(e.target.id==='round-select'){routeTo('matchups/'+e.target.value);}
    if(e.target.id==='results-round-select'){routeTo('results/'+e.target.value);}
    if(e.target.id==='team-view-select'){selectedRosterFilter='ALL';teamRosterViewMode='CURRENT';plannerPreviewTradeIds.clear();const value=String(e.target.value||'').toUpperCase();if(value===loggedTeamKey())routeTo('teams');else routeTo('team/'+value);}
    if(['draft-contract','draft-status','draft-fixed-position'].includes(e.target.id)) refreshDraftCheck();
    if(e.target.id==='draft-sort'){draftSort=e.target.value;const results=document.getElementById('draft-search-results');if(results)results.innerHTML=draftPoolListHtml();}
  });

  document.addEventListener('input', e => {
    if(protectedInteractionTarget(e.target))markInteractionDraft();
    if(e.target.id==='draft-search'){
      draftSearch=e.target.value;
      const results=document.getElementById('draft-search-results');
      if(results){results.innerHTML=draftPoolListHtml();}
    }
  });

  setupAccessGate();

  document.getElementById('open-team-login')?.addEventListener('click',()=>{void teamLoginUI();teamDialog.showModal();});
  document.getElementById('open-commissioner')?.addEventListener('click',()=>{void commissionerUI();commissionerDialog.showModal();});
  document.getElementById('open-notifications')?.addEventListener('click',()=>openNotifications());
  commissionerDialog?.addEventListener('close',clearInteractionDraft);
  teamDialog?.addEventListener('close',clearInteractionDraft);
  window.addEventListener('hashchange',()=>{clearInteractionDraft();if((location.hash||'#home')===lastRenderedHash)return;render();});
  window.addEventListener('storage',e=>{if([OVERRIDE_KEY,SELECTION_OVERRIDE_KEY,COMM_ACTIONS_KEY,TRANSACTION_REVERSALS_KEY,DRAFT_STATE_KEY,PROPOSALS_KEY,SEASON_SETUP_KEY,SEASON_RESULTS_KEY,LIVE_FEED_KEY,OPENING_BANK_KEY,PROPOSAL_WINDOWS_KEY,SCORING_SNAPSHOTS_KEY,DRAFT_POOL_KEY,PLAYER_MASTER_KEY].includes(e.key)){if(e.key===PROPOSALS_KEY)proposalCache=getLocalProposals();backgroundRefreshUi();}if(e.key===REMEMBERED_TEAM_LOGIN_KEY&&!siteAccessGranted())populateAccessGate();});

  // Lightweight non-UI test surface used by the bundled QA script.
  window.__PEGS_TEST__={appVersion:APP_VERSION,liveSyncDue:()=>liveSyncDue(),season:()=>currentSeason(),syncLive:(force=false,round=null)=>syncLiveProvider(force,round),sync:(force=true)=>syncFromServer({force}),historyHead:()=>getHistoryHead(),stateVersions:()=>getStateVersions(),effectiveRosters:()=>effectiveRosters(),missingScores:r=>missingScores(r),feedRecordFor:(n,c)=>feedRecordFor(n,c),registerPlayerFor:(n,c)=>registerPlayerFor(n,c),saveStatus:()=>saveStatus,pendingSaves:()=>pendingSaves.size,render,renderCommissionerControls,setIdentityForTest:(value)=>setIdentity(value),setProposalCacheForTest:(value)=>{proposalCache=Array.isArray(value)?value:[];},setPlannerPreviewTradeForTest:(id,on=true)=>{if(on)plannerPreviewTradeIds.add(String(id));else plannerPreviewTradeIds.delete(String(id));},setTeamRosterViewForTest:(view)=>{const v=String(view||'CURRENT').toUpperCase();teamRosterViewMode=['PLANNER','PROJECTED'].includes(v)?'PLANNER':'CURRENT';},plannerContext,plannerIssueList,rosterPlannerHtml,rosterWindowOfficialReadiness,rosterWindowLeagueReadinessHtml,getPlayerMaster,savePlayerMaster,reconcilePlayerMaster,playerMasterReadiness,currentSupercoachPlayer,playerMasterGateHtml,buildDraftPoolFromPlayerMaster,setCommissionerTabForTest:(tab)=>{commissionerTab=tab;renderCommissionerControls();},backupSheetRows,currentLocalRecoverySnapshot,writeArchiveWorkbook,completedWorkbookSeasonResults,recoveryStateSnapshot,ensure2026ArchiveBaseline,markInteractionDraft,clearInteractionDraft,backgroundRefreshUi,parseAflFixtureCsv,applySeasonFixtureRules,openingRoundBankingAllowed,normalizeSeasonSetup,newSeasonTemplate,seasonFinalsForRegularRounds,midSeasonDraftRound,seasonFixtureVerified,seasonFixtureCoverage,seasonActivationReadiness,seasonStructurePreview,roundPhaseStrip,generatePegsFixture,validatePegsFixture,saveSeasonSetup,getSeasonSetup,saveLiveFeed,getLiveFeed,getSelectionOverrides,saveSelectionOverrides,saveOpeningBank,getOpeningBank,calcTeamRound,effectiveRoundRecord,scoreCountForRoundRecord,topPlayersForRound,effectiveLadder,projectedLadderForRound,liveRoundBadge,liveFeedCompleteForRound,normalizeAvailabilityStatus,unavailableForProjection,mergeProviderTeamRecord,preSeasonDraftOrder,finalsAdjustedDraftOrder,draftTeamCanPick,availablePlayersAll,rosteredNameMatcher,withoutCutOffCopies,autoSaveSeasonAverages,draftAverageFor,lateAdditionsFrom,getSeasonAverages,draftPlacement,swapsUsed,retiredRosterPlayers,rosterSummary,draftPickLedger,draftPoolPhase,teamRoundPlayers,availabilityInfo,currentSeason,effectiveCurrentRound,getProposalWindows,saveProposalWindows,proposalWindowOpen,normalizedDraftType,validateDraft,rosterCycleState,setRosterCyclePhase,rosterCyclePending,preSeasonRosterReady,rosterCycleBlocksRound,draftLifecycleReadiness,getScoringSnapshots,saveScoringSnapshots,captureScoringSnapshot,scoringSnapshotForRound,scoringRostersForRound,futureScoringRound,nextUnfinalizedScoringRound,effectiveRosters,rosterSummary,rosterIsLegal,getTransactionReversals,saveTransactionReversals,visibleLegacyTransactions,transactionRecords,transactionPickRefs,transactionDependency,reverseTransaction,verifyCommissionerPassword,commissionerLoggedIn,teamLoggedIn,loggedTeamKey,clearBackendSession,clearCommissionerSession,dismissDialog,tradeActionFor,tradeImpactHtml,activeProposalStatus,submitProposal,respondTrade,approveProposal,getDraftState,saveDraftState,draftOrder,currentDraftTeam,nextDraftTeam,draftSecondsRemaining,draftIsOvertime,pushDraftPickBackLocal,advanceDraftLocal,getFigureheadOverrides,saveFigureheadOverrides,figureheadPlayer,figureheadAverage,playerPhotoUrl,warmTeamPortraitCache,teamRookieBench,playerProfileRoundCeiling,playerSeasonScoreHistory,playerPerformance,ordinal,teamFixtureRows,personalisedCurrentRound,completedTeamFixtures,personalisedLadderData,transactionInvolvesTeam,teamDashboardData,renderPersonalizedHome,finalsConfig,calculatedFinalsBracket,effectiveFinals,roundLabel,seedFinalsAutomatically,closeCurrentSeason,finalizeRound,rememberedTeamLogin,saveRememberedTeamLogin,siteAccessGranted,lockSiteForLogin,settleEntryViewport,completeSiteEntry,populateAccessGate};

  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
  document.body.classList.remove('pegs-booting');
  if(window.PEGS_BOOT?.gateOnly){
    // Signed out: only the login screen exists. League data downloads after login.
    lockSiteForLogin();void checkReleaseAnonymously();
    return;
  }
  window.addEventListener('pegs:data-ready',()=>{if(siteAccessGranted())render();});
  setInterval(()=>{document.querySelectorAll('.freshness-chip[data-updated-at]').forEach(el=>{const t=el.querySelector('.freshness-text');if(t)t.textContent=`${el.classList.contains('is-stale')?'May be out of date · ':''}Updated ${relTime(el.dataset.updatedAt)}`;});},15000);
  proposalCache=getLocalProposals();
  const seasonPill=document.getElementById('season-pill-year'); if(seasonPill)seasonPill.textContent=String(currentSeason());
  updateSessionUI();render();

  if(backendConfigured()){
    (async()=>{
      try{
        await refreshIdentity();
        await refreshCommissionerSession();
        if(siteAccessGranted()){
          void beginPostLoginSync();
          void callRpc('pegs_report_client',{p_version:APP_VERSION,p_user_agent:navigator.userAgent.slice(0,300)}).catch(()=>{});
          if(commissionerLoggedIn())void syncServerAuthority().catch(()=>{});
          const pill=document.getElementById('season-pill-year');if(pill)pill.textContent=String(currentSeason());
          updateSessionUI();render();
          await completeSiteEntry({teamKey:loggedTeamKey(),commissioner:commissionerLoggedIn()&&!teamLoggedIn(),mode:'none'});
        }else{
          lockSiteForLogin();
        }
      }catch(e){
        console.warn('PEGS login session restore failed',e);
        lockSiteForLogin('Log in to your franchise to enter PEGS.');
      }
    })();
    const backgroundSync=()=>{if(!siteAccessGranted()||document.hidden||captureCtx)return;syncFromServer().then(()=>{const pill=document.getElementById('season-pill-year');if(pill)pill.textContent=String(currentSeason());backgroundRefreshUi();}).catch(()=>{});};
    setInterval(backgroundSync,10000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)backgroundSync();});
    void checkReleaseAnonymously();
    const refreshSeconds=Math.max(60,Number(CONFIG.liveRefreshSeconds||90));
    setInterval(()=>{if(siteAccessGranted()&&!document.hidden){void syncLiveProvider(false);void autoSaveSeasonAverages();}},refreshSeconds*1000);setTimeout(()=>{if(siteAccessGranted())void autoSaveSeasonAverages();},8000);
  }else{
    lockSiteForLogin('Team Login needs the configured league server. Commissioner access remains available for this local preview.');
  }

})();
