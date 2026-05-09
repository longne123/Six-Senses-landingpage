export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(405).json({
      message: 'Method not allowed'
    })
  }

  try {

    const response = await fetch(
      'https://api.getresponse.com/v3/contacts',
      {
        method: 'POST',

        headers: {
          'X-Auth-Token':
            'api-key rgw38r8dn5ow0fy4hs14cvzvo69bexgh',

          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          name: req.body.name,
          email: req.body.email,

          campaign: {
            campaignId: 'LgUL0'
          },
          dayOfCycle: 0
        })
      }
    )

    // KHÔNG dùng response.json()
    const text = await response.text()

    let data = {}

    try {
      data = text ? JSON.parse(text) : {}
    } catch {
      data = { raw: text }
    }

    console.log(data)

    return res.status(response.status).json({
      success: response.ok,
      data
    })

  } catch (error) {

    console.error(error)

    return res.status(500).json({
      error: error.message
    })
  }
}