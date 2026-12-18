const SERVER_URL = 'https://frontend.cfx-services.net/api/servers/single/leek4x7';

export async function onRequestGet() {
  try {
    const response = await fetch(SERVER_URL, {
      headers: { Accept: 'application/json' },
      cf: { cacheTtl: 30 },
    });
    if (!response.ok) {
      throw new Error(`FiveM API returned ${response.status}`);
    }

    const { Data } = await response.json();
    const players = Number(Data?.clients);
    const maxClients = Number(Data?.sv_maxclients ?? Data?.svMaxclients);
    if (!Number.isInteger(players) || players < 0 ||
        !Number.isInteger(maxClients) || maxClients < 1) {
      throw new Error('FiveM API returned invalid player-count data');
    }

    return Response.json(
      { players, maxClients },
      { headers: { 'Cache-Control': 'public, max-age=30' } },
    );
  } catch (error) {
    console.error('FiveM player-count request failed:', error);
    return Response.json(
      { error: 'Unable to fetch the FiveM player count.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
