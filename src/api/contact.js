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
          'X-Auth-Token': 'api-key rgw38r8dn5ow0fy4hs14cvzvo69bexgh',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: req.body.name,
          email: req.body.email,
          campaign: {
            campaignId: 'LgUL0'
          }
        })
      }
    )

    const data = await response.json()

    return res.status(response.status).json(data)

  } catch (error) {

    return res.status(500).json({
      error: error.message
    })
  }
}

