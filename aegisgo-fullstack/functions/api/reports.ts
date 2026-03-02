interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  try {
    const { results } = await DB.prepare("SELECT * FROM reports ORDER BY created_at DESC").all();
    return Response.json(results);
  } catch (e: any) {
    return new Response(e.message, { status: 500 });
  }
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  try {
    const data: any = await context.request.json();
    const { type, description, latitude, longitude, risk_level, location_name } = data;

    if (!type || !latitude || !longitude || !risk_level) {
      return new Response("Missing required fields", { status: 400 });
    }

    const info = await DB.prepare(
      "INSERT INTO reports (type, description, latitude, longitude, risk_level, location_name) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .bind(type, description, latitude, longitude, risk_level, location_name)
    .run();

    return Response.json({ id: info.meta.last_row_id }, { status: 201 });
  } catch (e: any) {
    return new Response(e.message, { status: 500 });
  }
};
