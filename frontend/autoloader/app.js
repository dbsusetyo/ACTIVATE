// ============================================
// ACTIVATE NEXUS UI v1.2
// Play Has No Limit
// Presentation layer only
// ============================================

(function () {
  'use strict';

  var output = document.getElementById('console');
  if (!output || document.getElementById('loader')) return;

  function element(tag, id, parent, className, text) {
    var node = document.createElement(tag);
    if (id) node.id = id;
    if (className) node.className = className;
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function setText(node, value) {
    if (node) node.textContent = value;
  }

  // ==========================================
  // APPLICATION SHELL
  // ==========================================

  document.title = 'ACTIVATE | Play Has No Limit';

  var loader = element('main', 'loader', document.body, 'act-shell');

  // Top navigation
  var topbar = element('header', 'topbar', loader, 'act-topbar');
  var brand = element('div', 'brandIdentity', topbar, 'act-brand');

  var brandMark = element('div', 'brandMark', brand, 'act-brand-mark');

  var brandCopy = element('div', 'brandCopy', brand, 'act-brand-copy');
  element('div', 'brandName', brandCopy, '', 'ACTIVATE');
  element('div', 'brandSlogan', brandCopy, '', 'PLAY HAS NO LIMIT');

  var versionTag = element(
    'div', 'versionTag', topbar, 'act-version', 'ACTIVATE UI · v1.3'
  );

  // Hero artwork area. Artwork is supplied by activate-dashboard.css.
  var hero = element('section', 'brandHero', loader, 'act-hero');
  hero.setAttribute('aria-label', 'ACTIVATE brand artwork');

  // ==========================================
  // STATUS CARDS
  // ==========================================

  var statusGrid = element('section', 'statusGrid', loader, 'act-status-grid');

  function createStatusCard(id, label, value, detail, icon) {
    var card = element('article', id, statusGrid, 'act-status-card');
    var head = element('div', '', card, 'act-card-head');

    element('span', '', head, 'act-card-icon', icon);
    element('span', '', head, 'act-card-label', label);

    var valueNode = element('div', id + 'Value', card, 'act-card-value', value);
    var detailNode = element('div', id + 'Detail', card, 'act-card-detail', detail);

    return {
      card: card,
      value: valueNode,
      detail: detailNode
    };
  }

  var environmentCard = createStatusCard(
    'environmentCard', 'ENVIRONMENT', 'Detecting',
    'Reading browser environment', '01'
  );

  var firmwareCard = createStatusCard(
    'firmwareCard', 'FIRMWARE', 'Not detected',
    'Waiting for firmware information', '02'
  );

  var payloadCount = window.STANDALONE &&
    Number(window.STANDALONE.payloadCount);

  var payloadCard = createStatusCard(
    'payloadCard',
    'PAYLOAD',
    Number.isFinite(payloadCount) && payloadCount >= 0 &&
      window.STANDALONE
      ? String(payloadCount) + ' Embedded'
      : 'Unavailable',
    'Included in standalone package',
    '03'
  );

  var sessionCard = createStatusCard(
    'sessionCard', 'SESSION', 'Initializing',
    'Waiting for runtime events', '04'
  );

  // ==========================================
  // MAIN WORKSPACE
  // ==========================================

  var workspace = element('section', 'workspace', loader, 'act-workspace');

  // Session activity panel
  var activity = element('section', 'activityPanel', workspace, 'act-panel');
  var activityHeader = element('div', '', activity, 'act-panel-header');

  var activityTitle = element('div', '', activityHeader, 'act-panel-title');
  element('div', '', activityTitle, 'act-panel-heading', 'SESSION ACTIVITY');
  element(
    'div', '', activityTitle, 'act-panel-subtitle',
    'Runtime output and system events'
  );

  var liveIndicator = element('div', 'liveIndicator', activityHeader, 'act-live');
  element('span', '', liveIndicator, 'act-live-dot');
  element('span', '', liveIndicator, '', 'LIVE LOG');

  var logWrapper = element('div', 'logWrapper', activity, 'act-log-wrapper');
  logWrapper.appendChild(output);

  // Process overview panel
  var process = element('section', 'processPanel', workspace, 'act-panel');
  element('div', '', process, 'act-panel-heading', 'PROCESS OVERVIEW');
  element(
    'div', '', process, 'act-panel-subtitle',
    'Current initialization progress'
  );

  var progressValue = element(
    'div', 'progressValue', process, 'act-progress-value', '0%'
  );

  var progressContainer = element(
    'div', 'progressContainer', process, 'act-progress-container'
  );

  progressContainer.setAttribute('role', 'progressbar');
  progressContainer.setAttribute('aria-valuemin', '0');
  progressContainer.setAttribute('aria-valuemax', '100');
  progressContainer.setAttribute('aria-valuenow', '0');

  var progressBar = element(
    'div', 'progressBar', progressContainer, 'act-progress-bar'
  );

  var progressLabel = element(
    'div', 'progressLabel', process, 'act-progress-label', 'Starting ACTIVATE...'
  );

  // Process stages
  element('div', '', process, 'act-process-caption', 'PROCESS STAGES');

  var stagesContainer = element(
    'div', 'processStages', process, 'act-process-stages'
  );

  var processStages = {};

  [
    { id: 'initialization', label: 'Initialization' },
    { id: 'webkit', label: 'WebKit' },
    { id: 'runtime', label: 'Runtime' },
    { id: 'kernel', label: 'Kernel' },
    { id: 'loader', label: 'ELF Loader & Autoload' }
  ].forEach(function (stage) {
    var item = element(
      'div', 'stage-' + stage.id, stagesContainer, 'act-stage'
    );

    item.setAttribute('data-stage', stage.id);
    item.setAttribute('data-state', 'pending');

    var indicator = element(
      'span', '', item, 'act-stage-indicator', ''
    );

    var label = element(
      'span', '', item, 'act-stage-label', stage.label
    );

    var status = element(
      'span', '', item, 'act-stage-status', 'PENDING'
    );

    processStages[stage.id] = {
      item: item,
      indicator: indicator,
      label: label,
      status: status
    };
  });

  element('div', '', process, 'act-divider');

  element('div', '', process, 'act-process-caption', 'CURRENT SESSION STATUS');

  var processStatus = element(
    'div', 'processStatus', process, 'act-process-status', 'Initializing'
  );

  var processDetail = element(
    'div', 'processDetail', process, 'act-process-detail',
    'Waiting for runtime events'
  );

  // ==========================================
  // FOOTER
  // ==========================================

  var footer = element('footer', 'footer', loader, 'act-footer');

  element(
    'div', 'buildInfo', footer, 'act-footer-brand',
    'ACTIVATE · NEXUS BLUE'
  );

  var source = element(
    'div', 'sourceInfo', footer, 'act-footer-source',
    'Open-source foundation'
  );

  var link = element(
    'a', 'sourceLink', source, '', 'github.com/dbsusetyo/ACTIVATE'
  );

  link.href = 'https://github.com/dbsusetyo/ACTIVATE';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  // ==========================================
  // UI STATE
  // ==========================================

  var percent = 0;
  var finished = false;
  var sent = false;

  function setSession(value, detail, state) {
    setText(sessionCard.value, value);
    setText(sessionCard.detail, detail);
    setText(processStatus, value);
    setText(processDetail, detail);

    sessionCard.card.setAttribute('data-state', state || 'running');
    process.setAttribute('data-state', state || 'running');
  }

  function setEnvironment(value, detail) {
    setText(environmentCard.value, value);
    setText(environmentCard.detail, detail);
  }

  function setFirmware(version) {
    var value = version || '';
    var rejection = window.firmware &&
      typeof window.firmware.rejection === 'function'
      ? window.firmware.rejection()
      : null;

    if (!value) {
      setText(firmwareCard.value, 'Not detected');
      setText(
        firmwareCard.detail,
        rejection || 'Firmware information unavailable'
      );
      firmwareCard.card.setAttribute('data-state', 'unknown');
      return;
    }

    setText(firmwareCard.value, 'FW ' + value);

    if (rejection) {
      setText(firmwareCard.detail, rejection);
      firmwareCard.card.setAttribute('data-state', 'error');
    } else {
      setText(firmwareCard.detail, 'Supported firmware');
      firmwareCard.card.setAttribute('data-state', 'done');
    }
  }

  function detectEnvironment() {
    var ua = navigator.userAgent || '';
    var platform = 'Unknown platform';
    var browser = 'Unknown browser';

    if (/PlayStation 5/i.test(ua)) {
      platform = 'PlayStation 5';
      browser = 'PS5 WebKit';
    } else if (/Windows/i.test(ua)) {
      platform = 'Windows';
      browser = /Edg\//.test(ua) ? 'Microsoft Edge' :
        /Chrome\//.test(ua) ? 'Chrome' : 'Desktop browser';
    } else if (/Android/i.test(ua)) {
      platform = 'Android';
      browser = /Chrome\//.test(ua) ? 'Chrome' : 'Mobile browser';
    } else if (/iPhone|iPad/i.test(ua)) {
      platform = 'Apple device';
      browser = 'Mobile browser';
    } else if (/Macintosh|Mac OS/i.test(ua)) {
      platform = 'macOS';
      browser = /Edg\//.test(ua) ? 'Microsoft Edge' :
        /Chrome\//.test(ua) ? 'Chrome' : 'Safari';
    }

    setText(environmentCard.value, platform);
    setText(environmentCard.detail, browser);
    environmentCard.card.setAttribute(
      'data-state',
      /PlayStation 5/i.test(ua) ? 'done' : 'unknown'
    );
  }

  // Update individual process stage
  var activeStage = null;

  function setStage(id, state) {
    var stage = processStages[id];
    if (!stage) return;

    var labels = {
      pending: 'PENDING',
      running: 'RUNNING',
      completed: 'COMPLETED',
      failed: 'FAILED'
    };

    stage.item.setAttribute('data-state', state);
    stage.status.textContent = labels[state] || 'PENDING';

    if (state === 'running') {
      activeStage = id;
    } else if (state === 'completed' && activeStage === id) {
      activeStage = null;
    }
  }

  function completeStage(id) {
    setStage(id, 'completed');
  }

  function failActiveStage() {
    if (activeStage) {
      setStage(activeStage, 'failed');
    }
  }

  function update(next, message, state) {
    percent = Math.max(percent, Math.min(100, next));

    progressBar.style.width = percent + '%';
    progressValue.textContent = percent + '%';
    progressLabel.textContent = message;

    progressContainer.setAttribute('aria-valuenow', String(percent));
    progressContainer.setAttribute('aria-valuetext', message);
    progressContainer.setAttribute('data-state', state || 'running');

    if (state === 'error') {
      setSession('Error', message, 'error');
    } else if (state === 'done') {
      setSession('Complete', message, 'done');
    } else if (state === 'stopped') {
      setSession('Stopped', message, 'stopped');
    }
  }

  update(0, 'Starting ACTIVATE...', 'running');

  // Read actual browser and firmware information.
  detectEnvironment();
  setFirmware(window.fw_str || '');

  var firmwareNode = document.getElementById('hud-fw');
  if (firmwareNode) {
    var firmwareText = firmwareNode.textContent || '';
    var firmwareMatch = /(?:FW\s*)?(\d+\.\d+)/i.exec(firmwareText);
    if (firmwareMatch) setFirmware(firmwareMatch[1]);
  }

  // ==========================================
  // NATIVE CONSOLE LOG INTERPRETATION
  // ==========================================

  function readLine(line) {
    var text = line.textContent || '';

    var error =
      /(?:^|\s)log-(?:error|minus)(?:\s|$)/.test(line.className);

    // Desktop preview mode
    var previewStep = /ACTIVATE PREVIEW: (\d+) - (.+)/.exec(text);

    if (previewStep) {
      var previewPercent = Number(previewStep[1]);

      setSession('Preview', 'Simulated desktop environment · no PS5 runtime', 'running');

      if (previewPercent >= 10) setStage('initialization', 'completed');
      if (previewPercent >= 30) setStage('webkit', 'completed');
      if (previewPercent >= 40) setStage('runtime', 'running');
      if (previewPercent >= 65) setStage('kernel', 'running');
      if (previewPercent >= 90) {
        completeStage('runtime');
        completeStage('kernel');
        setStage('loader', 'running');
      }
      if (previewPercent >= 100) {
        completeStage('loader');
      }

      update(
        previewPercent,
        previewStep[2],
        previewPercent === 100 ? 'done' : 'running'
      );

      return;
    }

    if (/ACTIVATE PREVIEW MODE/.test(text)) {
      setSession('Preview', 'No PS5 runtime executed', 'running');
      return;
    }

    // Queue completion
    var summary =
      /queue finished: \d+\/\d+ completed, (\d+) failed/.exec(text);

    if (summary) {
      finished = true;

      if (Number(summary[1]) !== 0) {
        setStage('loader', 'failed');
        update(percent, 'Autoload failed. See session activity.', 'error');
      } else {
        completeStage('loader');
        update(
          100,
          sent ? 'Autoload finished.' : 'Payloads finished.',
          'done'
        );
      }
      return;
    }

    // Queue stopped
    if (/queue stopped:/.test(text)) {
      finished = true;

      if (error) {
        failActiveStage();
        update(percent, 'Stopped. See session activity.', 'error');
      } else if (/ELF loader is already accepting connections/.test(text)) {
        completeStage('loader');
        update(100, 'ELF loader already running.', 'done');
      } else {
        update(percent, 'Queue stopped.', 'stopped');
      }
      return;
    }

    if (error) {
      failActiveStage();
      update(percent, 'An error occurred. See session activity.', 'error');
      return;
    }

    if (finished) return;

    // Runtime and progress events
    if (/Firmware:/.test(text)) {
      var firmwareMatch = /Firmware:\s*(\d+\.\d+)/i.exec(text);
      if (firmwareMatch) {
        setFirmware(firmwareMatch[1]);
      } else {
        setFirmware(window.fw_str || '');
      }

    } else if (/Autoload: sent \d+ bytes/.test(text)) {
      sent = true;
      update(98, 'Finishing autoload...');

    } else if (/Staging and sending|Autoload: staging/i.test(text)) {
      setStage('loader', 'running');
      setSession('Transferring', 'Autoload payload staging', 'running');
      update(95, 'Loading autoload payload...');

    } else if (
      /Wobkot Relapse completed|Created bin thread|kernel exploit complete, we are root/i.test(text)
    ) {
      completeStage('runtime');
      completeStage('kernel');
      setStage('loader', 'running');
      setSession('Runtime active', 'ELF loader stage', 'running');
      update(90, 'ELF loader ready...');

    } else if (/Achieved jailbreak|ps9_stage4.*PASS/i.test(text)) {
      completeStage('kernel');
      setSession('Runtime active', 'Privilege stage reported', 'running');
      update(80, 'Privileges ready...');

    } else if (
      /Achieved (?:unrestricted kernel RW|kernel ARW)|ps8_stage3.*PASS/i.test(text)
    ) {
      setStage('kernel', 'running');
      update(65, 'Kernel read/write stage...');

    } else if (
      /Wobkot Relapse|===RELAPSE===|kernel exploit starting/i.test(text)
    ) {
      completeStage('webkit');
      setStage('runtime', 'running');
      setSession('Running', 'Runtime activity detected', 'running');
      update(40, 'Runtime activity...');

    } else if (/Wobkot userland ready|Achieved ROP/i.test(text)) {
      completeStage('initialization');
      completeStage('webkit');
      update(30, 'WebKit ready...');

    } else if (/Achieved ARW/i.test(text)) {
      setStage('kernel', 'running');
      update(20, 'Preparing environment...');

    } else if (/Starting Wobkot userland/i.test(text)) {
      setStage('initialization', 'running');
      setEnvironment('Initializing', 'Runtime initialization started');
      setSession('Initializing', 'Waiting for runtime events', 'running');
      update(10, 'Starting ACTIVATE...');

    } else {
      var stage = /\bSTAGE\s*([0-5])\b/i.exec(text);

      if (stage) {
        update(
          40 + Number(stage[1]) * 10,
          'Runtime stage reported...'
        );
      }
    }
  }

  // ==========================================
  // OBSERVE NATIVE CONSOLE
  // Do not replace writeLog or runtime APIs.
  // ==========================================

  var observer = new MutationObserver(function (records) {
    var changed = [];

    function remember(node) {
      if (node.nodeType !== 1) node = node.parentNode;

      while (node && node.parentNode !== output) {
        node = node.parentNode;
      }

      if (node && changed.indexOf(node) < 0) {
        changed.push(node);
      }
    }

    records.forEach(function (record) {
      if (record.target === output) {
        for (var i = 0; i < record.addedNodes.length; i++) {
          remember(record.addedNodes[i]);
        }
      } else {
        remember(record.target);
      }
    });

    changed.forEach(readLine);

    // Keep console memory and DOM usage bounded.
    while (output.children.length > 80) {
      output.removeChild(output.firstElementChild);
    }

    logWrapper.scrollTop = logWrapper.scrollHeight;
  });

  observer.observe(output, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class']
  });

}());
